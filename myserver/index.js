// Initialise what is needed
const express = require("express");
const app = express();
const port = 3000;
const responses = require("./responses.json");

// For fuzzy search
const Fuse = require("fuse.js");
// 0 - 1 range from "exact word" to "almost anything is acceptable"
const FUZZY_THRESHOLD = 0.34
// Shorter words such as "when" or "what" must match exactly
const FUZZY_MIN_WORD = 6
// "hii" and "byee" are still accepted
const SHORT_WORD_EXCEPTIONS = ["hi", "hey", "bye", "cya", "hello", "salve"]
// Fuse finds the word inside the keyword
const FUZZY_MAX_LENGTH_GAP = 1
// Misspellings account for less of the words actual value
const FUZZY_FACTOR = 0.5
// One inserted, missing, or swapped letter
const FUZZY_MAX_EDITS = 1

app.use(express.json())

function wordsIn(message) {
    return message.toLowerCase().split(/\W+/).filter(Boolean)
}

function keywordWeight(keywords, word) {
    if (!keywords || !Object.hasOwn(keywords, word)) return 0
    const weight = keywords[word]
    if (typeof weight === "number" && Number.isFinite(weight) && weight > 0) {
        return weight
    }
    return 0
}

function wordIsExactSomewhere(word) {
    for (const reply of responses.replies) {
        if (keywordWeight(reply.keywords, word)) return true
    }
    return false
}

// "hii" is "hi" with the last letter held down
function isRepeatedStretch(word, keyword) {
    if (!word.startsWith(keyword) || word.length === keyword.length) return false
    const extra = word.slice(keyword.length)
    const last = keyword[keyword.length - 1]
    for (const letter of extra) {
        if (letter !== last) return false
    }
    return true
}

// One inserted, missing, or swapped letter, such as "helo" or "hallo"
function isOneEdit(left, right) {
    const gap = Math.abs(left.length - right.length)
    if (gap > FUZZY_MAX_EDITS) return false
    if (gap === 0) {
        let edits = 0
        let i = 0
        while (i < left.length) {
            if (left[i] === right[i]) {
                i += 1
                continue
            }
            const swapped = i + 1 < left.length
                && left[i] === right[i + 1]
                && left[i + 1] === right[i]
            if (swapped) {
                edits += 1
                i += 2
            } else {
                edits += 1
                i += 1
            }
            if (edits > FUZZY_MAX_EDITS) return false
        }
        return edits === FUZZY_MAX_EDITS
    }
    const longer = left.length > right.length ? left : right
    const shorter = left.length > right.length ? right : left
    let i = 0
    let j = 0
    let edits = 0
    while (i < shorter.length && j < longer.length) {
        if (shorter[i] === longer[j]) {
            i += 1
            j += 1
            continue
        }
        edits += 1
        j += 1
        if (edits > FUZZY_MAX_EDITS) return false
    }
    return true
}

// "helo" drops a repeated letter. "hell" does not count
function dropsRepeatedLetter(word, keyword) {
    if (keyword.length !== word.length + 1) return false
    let i = 0
    let j = 0
    while (i < word.length && j < keyword.length) {
        if (word[i] === keyword[j]) {
            i += 1
            j += 1
            continue
        }
        return keyword.split(keyword[j]).length >= 3
    }
    return keyword.split(keyword[keyword.length - 1]).length >= 3
}

// Held-down greeting or farewell, such as "hii" or "helloo"
// "helo" is a one-letter miss of "hello". "they" does not count
function isShortException(word, keyword) {
    if (isRepeatedStretch(word, keyword)) return true
    if (keyword !== "hello" || word[0] !== keyword[0]) return false
    if (!isOneEdit(word, keyword)) return false
    if (word.length < keyword.length) return dropsRepeatedLetter(word, keyword)
    return true
}

function shortExceptionWeight(word, keywords) {
    if (word.length < 3) return 0
    let best = 0
    for (const keyword of SHORT_WORD_EXCEPTIONS) {
        const weight = keywordWeight(keywords, keyword)
        if (!weight || !isShortException(word, keyword)) continue
        // On a tie keep the heavier keyword
        if (weight > best) best = weight
    }
    return best
}

function sharedPrefixLength(left, right) {
    const limit = Math.min(left.length, right.length)
    let i = 0
    while (i < limit && left[i] === right[i]) i += 1
    return i
}

function typoScore(word, keyword) {
    if (word.length < FUZZY_MIN_WORD || keyword.length < FUZZY_MIN_WORD) return null
    if (Math.abs(word.length - keyword.length) > FUZZY_MAX_LENGTH_GAP) return null
    if (isOneEdit(word, keyword)) return 0
    const result = Fuse.match(word, keyword, {
        ignoreLocation: true,
        threshold: FUZZY_THRESHOLD,
    })
    if (!result.isMatch) return null
    // "assassinated" still reaches "assassination". "morning" does not reach "warning"
    if (result.score > 0.2 || sharedPrefixLength(word, keyword) < 4) return null
    return result.score
}

// Six-letter misspelling, or a short greeting such as "hii"
function fuzzyWeight(word, keywords) {
    const exception = shortExceptionWeight(word, keywords)
    if (word.length < FUZZY_MIN_WORD) return exception * FUZZY_FACTOR

    let best = 0
    let bestScore = Infinity
    for (const keyword of Object.keys(keywords || {})) {
        const weight = keywordWeight(keywords, keyword)
        if (!weight) continue
        const score = typoScore(word, keyword)
        if (score === null) continue
        // On a tie keep the heavier keyword
        if (score < bestScore || (score === bestScore && weight > best)) {
            best = weight
            bestScore = score
        }
    }
    if (exception > best) best = exception
    return best * FUZZY_FACTOR
}

function weightFor(word, keywords) {
    const exact = keywordWeight(keywords, word)
    if (exact) return exact
    // An exact keyword beats a misspelling. "remember" is not "remembered"
    if (wordIsExactSomewhere(word)) return 0
    return fuzzyWeight(word, keywords)
}

// Add the weights of keywords that appear as whole words (including a close misspelling)
function scoreReply(words, reply) {
    let score = 0
    let hits = 0
    let heaviest = 0
    for (const word of words) {
        const weight = weightFor(word, reply.keywords)
        if (!weight) continue
        score += weight
        hits += 1
        if (weight > heaviest) heaviest = weight
    }
    return { score, hits, heaviest }
}

function findReply(id) {
    return responses.replies.find((item) => item.id === id) || null
}

// Rather than using keywords, check for certain strings when asking him what he can tell you about
// Exception to using keywords as you can't use sentences for keywords
function asksWhatHeKnows(text) {
    return /\bwhat can you tell\b/.test(text)
        || /\bwhat do you know\b/.test(text)
        || /\bwhat can i ask\b/.test(text)
        || /\bwhat should i ask\b/.test(text)
        || /\bwhat are you able\b/.test(text)
        || /\bwhat topics\b/.test(text)
}

function anotherReplyScores(words, skipId) {
    for (const reply of responses.replies) {
        if (reply.id === skipId) continue
        if (scoreReply(words, reply).score > 0) return true
    }
    return false
}

// A whole phrase wins before single words. "good morning" is not "good"
function phraseReply(message) {
    const text = message.toLowerCase()
    const words = wordsIn(message)
    // "caesar salad" in either order. A lone "salad" is the same insult
    if (words.includes("salad") && words.includes("caesar")) {
        return findReply("salad")
    }
    // Calling him weak, or just saying "weak" or "weakest".
    // "was the army weak" is not this insult, so "weak" is not a scoring keyword.
    const addressed = words.includes("you") || words.includes("youre")
        || words.includes("caesar") || words.includes("julius")
    const insult = words.includes("weak") || words.includes("weaker")
        || words.includes("weakest") || words.includes("weakling")
    const onlyWeak = words.length > 0 && words.every((word) => {
        return word === "weak" || word === "weakest"
    })
    if ((addressed && insult) || onlyWeak) {
        return findReply("weak")
    }
    // "what can you tell me" is not a subject. A named subject still wins
    if (asksWhatHeKnows(text) && !anotherReplyScores(words, "topics")) {
        return findReply("topics")
    }
    // "who are you" is identity. A named subject still wins, as with topics.
    // A lone "who" is not a scoring keyword.
    const asksIdentity = /\bwho are you\b/.test(text)
        || /\bwho you are\b/.test(text)
        || /\bwho(?:'|’)?re you\b/.test(text)
        || /\bwho (is|was) (julius )?caesar\b/.test(text)
    // A place such as "in rome" is not a subject. "who was caesar's wife" still is.
    if (asksIdentity && !substantiveReplyScores(words, "identity")) {
        return findReply("identity")
    }
    const phrases = [
        [/\bgood\s+(morning|evening|afternoon)\b/, "greeting"],
        [/\bdie\s+is\s+cast\b/, "die_is_cast"],
        [/\balea\s+iacta\b/, "die_is_cast"],
        [/\blast\s+words\b/, "et_tu"],
        [/\bet\s+tu\b/, "et_tu"],
    ]
    for (const [pattern, id] of phrases) {
        if (!pattern.test(text)) continue
        return findReply(id)
    }
    return null
}

// "die" answers for Caesar. It does not answer for Napoleon, and "rome" does not steal that question.
const STEAL_WORDS = ["die", "died", "death", "kill", "killed", "murder", "murdered", "stab", "stabbed", "assassination", "assassinated"]
const QUESTION_WORDS = ["how", "why", "when", "where", "what", "who"]
const FILLER = ["the", "a", "an", "of", "to", "in", "on", "for", "and", "or", "is", "was", "were", "are", "did", "do", "does", "with", "about", "from", "that", "this", "it", "his", "her", "their", "my", "me", "we", "our", "at", "by", "be", "been", "have", "has", "had", "not", "but", "if", "so", "than", "then", "there", "here", "tell", "like", "please", "really", "just", "want", "think", "know"]
const HOW_CONTINUATIONS = ["going", "things", "actually", "alright", "okay"]
const INCIDENTAL = ["rome", "forum", "war", "gaul", "egypt", "britain", "germany", "germania", "city", "streets", "world", "countries", "home", "capital"]

function aboutCaesar(words) {
    return words.includes("you") || words.includes("your") || words.includes("youre")
        || words.includes("his") || words.includes("he") || words.includes("him")
        || words.includes("caesar") || words.includes("julius")
}

function substantiveReplyScores(words, skipId) {
    for (const reply of responses.replies) {
        if (reply.id === skipId) continue
        const hits = hitWords(words, reply).filter((word) => {
            return !QUESTION_WORDS.includes(word) && !INCIDENTAL.includes(word)
        })
        if (hits.length > 0) return true
    }
    return false
}

function unknownName(words) {
    return words.some((word) => {
        if (word.length < 3) return false
        if (STEAL_WORDS.includes(word)) return false
        if (QUESTION_WORDS.includes(word)) return false
        if (FILLER.includes(word)) return false
        if (HOW_CONTINUATIONS.includes(word)) return false
        if (aboutCaesar([word]) || word === "he" || word === "him") return false
        if (wordIsExactSomewhere(word)) return false
        return true
    })
}

function hitWords(words, reply) {
    return words.filter((word) => weightFor(word, reply.keywords) > 0)
}

function onlyStealOrQuestion(hits) {
    return hits.length > 0 && hits.every((word) => {
        return STEAL_WORDS.includes(word) || QUESTION_WORDS.includes(word)
    })
}

function incidentalOnly(hits) {
    const meaningful = hits.filter((word) => {
        return !STEAL_WORDS.includes(word) && !QUESTION_WORDS.includes(word)
    })
    return meaningful.length > 0 && meaningful.every((word) => INCIDENTAL.includes(word))
}

function deathCard(words) {
    let chosen = null
    let chosenScore = 0
    for (const reply of responses.replies) {
        const hits = hitWords(words, reply)
        if (!hits.some((word) => STEAL_WORDS.includes(word))) continue
        const scored = scoreReply(words, reply)
        if (scored.score <= chosenScore) continue
        chosen = reply
        chosenScore = scored.score
    }
    return chosen
}

function subjectReply(words, skipped) {
    let chosen = null
    let chosenScore = 0
    for (const reply of responses.replies) {
        if (reply === skipped) continue
        const hits = hitWords(words, reply).filter((word) => {
            return !STEAL_WORDS.includes(word)
                && !QUESTION_WORDS.includes(word)
                && !INCIDENTAL.includes(word)
                && word !== "caesar"
                && word !== "julius"
        })
        if (hits.length === 0) continue
        const scored = scoreReply(words, reply)
        if (scored.score <= chosenScore) continue
        chosen = reply
        chosenScore = scored.score
    }
    return chosen
}

function preferredSubject(words, identity) {
    let chosen = null
    let chosenScore = 0
    for (const reply of responses.replies) {
        if (reply === identity) continue
        const hits = hitWords(words, reply).filter((word) => {
            return !QUESTION_WORDS.includes(word) && !INCIDENTAL.includes(word)
        })
        if (hits.length === 0) continue
        const scored = scoreReply(words, reply)
        if (scored.score < chosenScore) continue
        if (scored.score === chosenScore && chosen) continue
        chosen = reply
        chosenScore = scored.score
    }
    if (!chosen || chosenScore < scoreReply(words, identity).score) return null
    return chosen
}

function replyToChat(message) {
    const phrase = phraseReply(message)
    if (phrase) return { text: phrase.text, id: phrase.id }

    const words = wordsIn(message)
    let best = null
    let bestScore = 0
    let bestHits = 0
    let bestHeaviest = 0

    for (const reply of responses.replies) {
        const scored = scoreReply(words, reply)
        if (scored.score > bestScore) {
            best = reply
            bestScore = scored.score
            bestHits = scored.hits
            bestHeaviest = scored.heaviest
            continue
        }
        // On a tie, more matching words win, then the heavier keyword
        if (scored.score !== bestScore || scored.score === 0) continue
        if (scored.hits < bestHits) continue
        if (scored.hits === bestHits && scored.heaviest <= bestHeaviest) continue
        best = reply
        bestHits = scored.hits
        bestHeaviest = scored.heaviest
    }

    // "who is caesar's daughter" ties the name with the subject. The subject wins.
    if (best && best.id === "identity") {
        const subject = preferredSubject(words, best)
        if (subject) best = subject
    }

    // A heavier place must not beat the person the question is about.
    // "how did pompey die in britain" is Pompey. "how did he die in gaul" is still Caesar.
    const deathQuestion = words.some((word) => STEAL_WORDS.includes(word))
    if (best && incidentalOnly(hitWords(words, best))) {
        const named = subjectReply(words, best)
        if (named) {
            best = named
        } else if (deathQuestion && aboutCaesar(words) && !unknownName(words)) {
            const death = deathCard(words)
            if (death) best = death
        } else if (deathQuestion && !aboutCaesar(words) && unknownName(words)) {
            best = null
        }
    } else if (deathQuestion && best && !aboutCaesar(words) && onlyStealOrQuestion(hitWords(words, best))) {
        if (unknownName(words)) {
            best = null
        } else {
            const named = subjectReply(words, best)
            if (named) best = named
        }
    }

    if (!best) {
        const lines = responses.fallbackResponses
        // Safety fallback
        if (!lines || lines.length === 0) return { text: responses.fallback }
        const randomIndex = Math.floor(Math.random() * lines.length)
        return { text: lines[randomIndex] }
    }
    return { text: best.text, id: best.id }
}

// Request and Response
app.post("/api/chat", (req, res) => {
    const message = req.body && req.body.message
    //If no message, http error 400 Bad Request
    if (typeof message !== "string" || message.trim().length === 0) {
        res.status(400).json({ error: "Message required"})
        return
    }
    const result = replyToChat(message)
    // id is the card. A fallback has none, so the text still stands alone
    const body = { reply: result.text }
    if (result.id) body.id = result.id
    res.json(body)
})

// Unreadable JSON has no message so it gets the same 400 as a missing message
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        res.status(400).json({ error: "Message required"})
        return
    }
    next(err)
})

app.listen(port, () => {
    console.log(`Backend is working on port ${port}`);
});
