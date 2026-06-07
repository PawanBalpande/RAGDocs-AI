import { useState } from 'react'

function ChatPage() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleAsk = async () => {
    if (!question.trim()) return

    setLoading(true)
    setAnswer('')
    setError('')

    try {
      const response = await fetch('http://localhost:8000/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })

      const data = await response.json()

      if (response.ok) {
        setAnswer(data.answer)
      } else {
        setError(`Error: ${data.detail}`)
      }
    } catch {
      setError('Could not connect to the server. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAsk()
    }
  }

  return (
    <div className="page">
      <h2>Ask a Question</h2>
      <p className="subtitle">Ask anything about your uploaded documents</p>

      <div className="chat-box">
        <textarea
          placeholder="Type your question here... (Enter to send)"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={3}
        />
        <button onClick={handleAsk} disabled={loading || !question.trim()}>
          {loading ? 'Thinking...' : 'Ask'}
        </button>
      </div>

      {error && <p className="status error">{error}</p>}

      {answer && (
        <div className="answer-box">
          <h3>Answer</h3>
          <p>{answer}</p>
        </div>
      )}
    </div>
  )
}

export default ChatPage
