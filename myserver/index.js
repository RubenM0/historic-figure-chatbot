// Initialise what is needed
const express = require("express");
const app = express();
const port = 3000;
const responses = require("./responses.json");

const Fuse = require("fuse.js");
// 0 - 1 range from "exact word" to "almost anything is acceptable"
const FUZZY_THRESHOLD = 0.3
const minWordAcceptance = 4
// Shorter words such as "when" or "what" must match exactly
const FUZZY_MIN_WORD = 5
// Fuse finds the word inside the keyword
const FUZZY_MAX_LENGTH_GAP = 2
// Misspellings account for less of the words actual value
const FUZZY_FACTOR = 0.5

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

// Close misspelling of a keyword that is at least 4 characters
function fuzzyWeight(word, keywords) {
    if (word.length < FUZZY_MIN_WORD) return 0
    let best = 0
    let bestScore = Infinity
    for (const keyword of Object.keys(keywords || {})) {
        const weight = keywordWeight(keywords, keyword)
        if (!weight || keyword.length < minWordAcceptance) continue
        if (Math.abs(word.length - keyword.length) > FUZZY_MAX_LENGTH_GAP) continue
        const result = Fuse.match(word, keyword, {
            ignoreLocation: true,
            threshold: FUZZY_THRESHOLD,
        })
        if (!result.isMatch) continue
        // On a tie keep the heavier keyword
        if (result.score < bestScore || (result.score === bestScore && weight > best)) {
            best = weight
            bestScore = result.score
        }
    }
    return best * FUZZY_FACTOR
}

function weightFor(word, keywords) {
    const exact = keywordWeight(keywords, word)
    if (exact) return exact
    return fuzzyWeight(word, keywords)
}

// Add the weights of keywords that appear as whole words (including a close misspelling)
function scoreReply(words, reply) {
    let score = 0
    for (const word of words) {
        score += weightFor(word, reply.keywords)
    }
    return score
}

function replyToChat(message) {
    const words = wordsIn(message)
    let best = null
    let bestScore = 0

    for (const reply of responses.replies) {
        const score = scoreReply(words, reply)
        if (score > bestScore) {
            best = reply
            bestScore = score
        }
    }

    if (!best) {
        return responses.fallback
    }
    return best.text
}

// Request and Response
app.post("/api/chat", (req, res) => {
    const message = req.body && req.body.message
    //If no message, http error 400 Bad Request
    if (typeof message !== "string" || message.trim().length === 0) {
        res.status(400).json({ error: "Message required"})
        return
    }
    res.json({ reply: replyToChat(message)})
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
