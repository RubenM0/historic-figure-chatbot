import { useEffect, useRef, useState } from 'react'
import './Chatbuttons.css'

function chatLabel(chat) {
  const first = chat.messages.find((message) => message.role === 'user')
  const text = first ? first.text : 'Saved chat'
  if (text.length <= 42) return text
  return text.slice(0, 39) + '...'
}

function chatWhen(chat) {
  const date = new Date(chat.savedAt)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleString()
}

export default function Chatbuttons({
  savedCount,
  savedLimit,
  savedChats,
  notice,
  disabled,
  canSave,
  onNew,
  onImport,
  onSave,
  onReturn,
  onDeleteSaved,
  onResetSaved,
}) {
  const fileRef = useRef(null)
  const chatMenuRef = useRef(null)
  const [chatsOpen, setChatsOpen] = useState(false)

  useEffect(() => {
    if (!chatsOpen) return undefined

    function closeOnOutsideClick(event) {
      if (!chatMenuRef.current?.contains(event.target)) setChatsOpen(false)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [chatsOpen])

  function openImport() {
    if (disabled) return
    fileRef.current?.click()
  }

  function chooseFile(event) {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (file) onImport(file)
  }

  return (
    <nav className="chat-buttons" aria-label="Chat actions">
      <div className="chat-menu" ref={chatMenuRef}>
        <button
          className="chat-action-button"
          type="button"
          aria-expanded={chatsOpen}
          aria-controls="saved-chats"
          onClick={() => setChatsOpen((prev) => !prev)}
        >
          <span className="chat-menu-label">Chats</span>
          <span className="chat-menu-count">
            {savedCount}/{savedLimit}
          </span>
        </button>
        {chatsOpen && (
          <div className="chat-saved-panel" id="saved-chats">
            <p className="chat-saved-heading">Saved chats</p>
            <button
              className="chat-saved-reset"
              type="button"
              disabled={disabled || savedChats.length === 0}
              onClick={onResetSaved}
            >
              Clear saved chats
            </button>
            <p className="chat-saved-note">This clears all chats and the open chat stays.</p>
            {savedChats.length === 0 ? (
              <p className="chat-saved-empty">No saved chats.</p>
            ) : (
              <ul className="chat-saved-list">
                {savedChats.map((chat, index) => {
                  const label = chatLabel(chat)
                  return (
                    <li className="chat-saved-item" key={`${chat.savedAt}-${index}`}>
                      <span className="chat-saved-item-text">
                        <span className="chat-saved-item-label">{label}</span>
                        <span className="chat-saved-item-when">{chatWhen(chat)}</span>
                      </span>
                      <span className="chat-saved-actions">
                        <button
                          className="chat-saved-return"
                          type="button"
                          disabled={disabled}
                          aria-label={`Return to ${label}`}
                          onClick={() => onReturn(index)}
                        >
                          Return
                        </button>
                        <button
                          className="chat-saved-delete"
                          type="button"
                          disabled={disabled}
                          aria-label={`Delete ${label}`}
                          onClick={() => onDeleteSaved(index)}
                        >
                          Delete
                        </button>
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        )}
      </div>
      {savedCount >= savedLimit && (
        <p className="chat-saved-warning" role="status">
          Max conversations reached. A new conversation will not be saved until a slot is freed.
        </p>
      )}
      <button className="chat-action-button" type="button" disabled={disabled} onClick={onNew}>
        New chat
      </button>
      <button className="chat-action-button" type="button" disabled={disabled} onClick={openImport}>
        Import chat
      </button>
      <button className="chat-action-button" type="button" disabled={disabled || !canSave} onClick={onSave}>
        Save chat
      </button>
      <input
        ref={fileRef}
        className="chat-file-input"
        type="file"
        accept="application/json"
        onChange={chooseFile}
      />
      {notice && (
        <p className="chat-action-notice" role="status">
          {notice}
        </p>
      )}
    </nav>
  )
}
