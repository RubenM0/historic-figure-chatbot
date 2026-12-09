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
