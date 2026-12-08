import { useState } from 'react'
import './Composer.css'

export default function Composer({ onSend, disabled }) {
  const [text, setText] = useState('')

  return (
    <form
      className="composer"
      onSubmit={(event) => {
        event.preventDefault()
        const trimmed = text.trim()
        if (!trimmed || disabled) return
        onSend(trimmed)
        setText('')
      }}
    >
      <input
        className="composer-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Ask Caesar a question"
        aria-label="Message"
      />
      <button className="composer-button" type="submit" aria-label="Send message" disabled={disabled}>
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M12 19V5m-7 7 7-7 7 7" />
        </svg>
      </button>
    </form>
  )
}
