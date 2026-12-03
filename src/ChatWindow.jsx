import { useEffect, useRef, useState } from 'react'
import './ChatWindow.css'

const questionPool = [
  'Why did you cross the Rubicon?',
  'What happened between you and Cleopatra?',
  'Who was Pompey?',
  'Who was Brutus?',
  'What was your childhood like?',
  'Who were your parents?',
  'What did you do in Gaul?',
  'What happened when pirates captured you?',
  'What reforms did you introduce?',
  'What happened on the Ides of March?',
  'Who was Mark Antony?',
  'Did you have children?',
  'What was your greatest victory?',
  'What was your relationship with Cicero?',
  'What was your horse like?',
  'What did you think of Alexander the Great?',
]

function getRandomQuestions() {
  return [...questionPool]
    .sort(() => Math.random() - 0.5)
    .slice(0, 2)
}

export default function ChatWindow({
  messages = [],
  thinking = false,
  onSuggestedQuestion,
}) {
  const [suggestedQuestions, setSuggestedQuestions] = useState(getRandomQuestions)
  const previousMessagesRef = useRef(messages)

  const windowRef = useRef(null)

  useEffect(() => {
    const el = windowRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, thinking])
  useEffect(() => {
  if (
    previousMessagesRef.current !== messages &&
    messages.length === 0
  ) {
    setSuggestedQuestions(getRandomQuestions())
  }

  previousMessagesRef.current = messages
}, [messages])

  return (
    <section
      ref={windowRef}
      className="chat-window"
      aria-label="Messages"
      aria-live="polite"
    >
      {messages.length === 0 && !thinking && (
        <div className="chat-empty-state">
          <h3>What would you like to ask Caesar?</h3>
          <p>Choose a question to start the conversation.</p>

          <div className="suggested-questions">
            {suggestedQuestions.map((question) => (
              <button
                key={question}
                type="button"
                className="suggested-question"
                onClick={() => onSuggestedQuestion(question)}
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {messages.map((m) => (
        <p
          className={
            m.role === 'figure'
              ? 'chat-message chat-message-figure'
              : 'chat-message chat-message-user'
          }
          key={m.id}
        >
          {m.text}
          <span className="chat-message-time">
            {m.time}
          </span>
        </p>
      ))}
      {thinking && (
        <div
          className="chat-message chat-message-figure chat-typing"
          role="status"
          aria-label="Caesar is typing"
        >
          <span className="chat-typing-dot" />
          <span className="chat-typing-dot" />
          <span className="chat-typing-dot" />
        </div>
      )}
    </section>
  )
}
