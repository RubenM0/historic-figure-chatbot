import { useEffect, useRef, useState } from 'react'
import './App.css'
import ChatWindow from './ChatWindow.jsx'
import Composer from './Composer.jsx'
import Settings from './Settings.jsx'
import Chatbuttons from './Chatbuttons.jsx'
import CaesarPortrait from './CaesarPortrait.jsx'

const CHAT_LIMIT = 20
const CHAT_KEY = "historic-chats"
const FIGURE = "Julius Caesar"
const DEBUG = true

function debugChat(label, detail) {
  if (!DEBUG) return
  console.log("[debug]", label, detail)
}

function toSavedChat(messages) {
  return {
    version: 1,
    figure: FIGURE,
    savedAt: new Date().toISOString(),
    messages: messages.map((message) => ({
      role: message.role,
      text: message.text,
    })),
  }
}

function readSavedChat(value) {
  if (!value || value.version !== 1 || value.figure !== FIGURE) return null
  if (!Array.isArray(value.messages)) return null
  const messages = []
  for (const message of value.messages) {
    if (!message || (message.role !== "user" && message.role !== "figure")) return null
    if (typeof message.text !== "string") return null
    messages.push({ role: message.role, text: message.text })
  }
  return messages
}

function loadStoredChats() {
  try {
    const raw = localStorage.getItem(CHAT_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((chat) => readSavedChat(chat))
  } catch {
    return []
  }
}

function writeStoredChats(chats) {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(chats))
    return true
  } catch {
    return false
  }
}

function replaceStoredChat(savedAt, messages) {
  const stored = loadStoredChats()
  const index = stored.findIndex((chat) => chat.savedAt === savedAt)
  if (index === -1) return null
  const next = stored.map((chat, chatIndex) => {
    if (chatIndex !== index) return chat
    return {
      version: 1,
      figure: FIGURE,
      savedAt: chat.savedAt,
      messages: messages.map((message) => ({
        role: message.role,
        text: message.text,
      })),
    }
  })
  if (!writeStoredChats(next)) return loadStoredChats()
  return next
}

function rememberChat(chat) {
  const next = [chat, ...loadStoredChats()].slice(0, CHAT_LIMIT)
  if (!writeStoredChats(next)) return loadStoredChats()
  return next
}

function downloadChat(chat) {
  const blob = new Blob([JSON.stringify(chat, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")

  link.href = url
  link.download = "caesar-chat.json"
  link.click()

  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Set Ceasar image to angry if the question is invalid
const FALLBACK_LINES = [
  "I do not take your meaning.",
  "I am not sure what you mean. I cannot conquer a question I do not understand.",
  "I do not follow. I have conquered much, but I cannot know everything.",
  "I am unfamiliar with that subject. Even Julius Caesar cannot know everything.",
  "That makes little sense to me. I expect more clarity from those who wish to be understood.",
  "I cannot give you an answer when I do not understand the question.",
]

function portraitMood(messages, thinking, holdingReaction) {
  if (messages.length === 0 && !thinking) return "statue"
  if (thinking) return "thinking"
  if (!holdingReaction) return "idle"
  for (let index = messages.length - 1; index >= 0; index--) {
    const message = messages[index]
    if (message.role !== "figure") continue

    // Insult cards use the raging portrait
    if (message.card === "salad" || message.card === "weak") return "raging"
    if (FALLBACK_LINES.includes(message.text)) return "angry"
    return "happy"
  }
  return "idle"
}

// Main stuff
function App() {
  // Message states
  const [messages, setMessages] = useState([])
  const [thinking, setThinking] = useState(false)
  const [savedChats, setSavedChats] = useState(() => loadStoredChats())
  const [notice, setNotice] = useState("")
  const [holdingReaction, setHoldingReaction] = useState(false)

  const nextId = useRef(0)
  const thinkingRef = useRef(false)
  const openSavedAt = useRef("")

  // Timers
  const idleTimer = useRef(null)
  const thinkingTime = 1500
  const countdownToIdle = 2000

  function clearIdleTimer() {
    clearTimeout(idleTimer.current)
    idleTimer.current = null
  }

  function releaseReaction() {
    clearIdleTimer()
    setHoldingReaction(false)
  }

  function armIdleTimer() {
    clearIdleTimer()
    setHoldingReaction(true)
    idleTimer.current = setTimeout(() => {
      idleTimer.current = null
      setHoldingReaction(false)
    }, countdownToIdle)
  }

  useEffect(() => {
    return () => clearTimeout(idleTimer.current)
  }, [])

  async function handleSend(text) {
    if (thinkingRef.current) return
    thinkingRef.current = true
    releaseReaction()
    setThinking(true)

    const id = nextId.current++
    const withUser = [...messages, {
  id,
  role: "user",
  text,
  time: new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit'
  })
}]
    setMessages(withUser)
    persistOpenChat(withUser)

    try {
      // Hold dots until thinkingTime passes which is called at setTimeout()
      debugChat("backend", { message: text })
      const [response] = await Promise.all([
        fetch("/api/chat", {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify({ message: text }),
        }),
        new Promise((resolve) => setTimeout(resolve, thinkingTime)),
      ])

      debugChat("backend", { talking: true, status: response.status })
      if (!response.ok) return

      const data = await response.json()
      debugChat("message received", { reply: data.reply, id: data.id })
      if (!data.reply) return

      const replyId = nextId.current++
      const figure = {
  id: replyId,
  role: "figure",
  text: data.reply,
  time: new Date().toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit'
  })
}
      if (typeof data.id === "string") figure.card = data.id
      const withReply = [...withUser, figure]
      setMessages(withReply)
      persistOpenChat(withReply)
      armIdleTimer()
    } catch (error) {
      // Dots clear below and don't invent a reply
      debugChat("backend", { talking: false, error: String(error) })
    } finally {
      thinkingRef.current = false
      setThinking(false)
    }
  }

  function persistOpenChat(nextMessages) {
    if (nextMessages.length === 0) return
    const savedAt = openSavedAt.current
    if (savedAt) {
      const existing = loadStoredChats().find((chat) => chat.savedAt === savedAt)
      if (existing) {
        const updated = replaceStoredChat(savedAt, nextMessages)
        if (updated) setSavedChats(updated)
        return
      }
    }
    if (loadStoredChats().length >= CHAT_LIMIT) return
    const chat = toSavedChat(nextMessages)
    openSavedAt.current = chat.savedAt
    setSavedChats(rememberChat(chat))
  }

  function handleNew() {
    if (thinkingRef.current) return
    openSavedAt.current = ""
    nextId.current = 0
    releaseReaction()
    setMessages([])
    setNotice("")
  }

  function handleSave() {
    if (thinkingRef.current || messages.length === 0) return
    downloadChat(toSavedChat(messages))
    setNotice("")
  }

  function handleImport(file) {
    if (thinkingRef.current) return
    const reader = new FileReader()
    reader.onload = () => {
      if (thinkingRef.current) return
      let parsed
      try {
        parsed = JSON.parse(String(reader.result))
      } catch {
        setNotice("That file is not a saved chat.")
        return
      }
      const saved = readSavedChat(parsed)
      if (!saved) {
        setNotice("That file is not a saved chat.")
        return
      }
      const next = saved.map((message, index) => ({
        id: index,
        role: message.role,
        text: message.text,
      }))
      nextId.current = next.length
      openSavedAt.current = ""
      releaseReaction()
      setMessages(next)
      setNotice("")
    }
    reader.onerror = () => {
      setNotice("That file is not a saved chat.")
    }
    reader.readAsText(file)
  }

  function handleReturn(index) {
    if (thinkingRef.current) return
    const chosen = savedChats[index]
    const saved = readSavedChat(chosen)
    if (!saved) return
    openSavedAt.current = chosen.savedAt || ""
    const next = saved.map((message, messageIndex) => ({
      id: messageIndex,
      role: message.role,
      text: message.text,
    }))
    nextId.current = next.length
    thinkingRef.current = false
    releaseReaction()
    setThinking(false)
    setMessages(next)
    setNotice("")
  }

  function handleDeleteSaved(index) {
    if (thinkingRef.current) return
    const removed = savedChats[index]
    const next = savedChats.filter((_, chatIndex) => chatIndex !== index)
    if (!writeStoredChats(next)) return
    if (removed && removed.savedAt === openSavedAt.current) {
      openSavedAt.current = ""
    }
    setSavedChats(next)
  }

  function handleResetSaved() {
    if (thinkingRef.current) return
    if (!writeStoredChats([])) return
    openSavedAt.current = ""
    setSavedChats([])
  }

  const mood = portraitMood(messages, thinking, holdingReaction)

  return (
    <div className="page">
      <Settings />
      <Chatbuttons
        savedCount={savedChats.length}
        savedLimit={CHAT_LIMIT}
        savedChats={savedChats}
        notice={notice}
        disabled={thinking}
        canSave={messages.length > 0}
        onNew={handleNew}
        onImport={handleImport}
        onSave={handleSave}
        onReturn={handleReturn}
        onDeleteSaved={handleDeleteSaved}
        onResetSaved={handleResetSaved}
      />
      <h1>Julius Caesar Chatbot</h1>
      <div className="chat-stage">
        <img
          className="chat-parchment"
          src="/images/parchment.png"
          alt=""
          aria-hidden="true"
        />
        <section className="chat-panel" aria-label="Chat">
          <ChatWindow
            messages={messages}
            thinking={thinking}
            onSuggestedQuestion={handleSend}
          />
          <Composer onSend={handleSend} disabled={thinking} />
        </section>
        <CaesarPortrait mood={mood} />
      </div>

    </div>
  )
}

export default App
