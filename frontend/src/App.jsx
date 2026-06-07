import { useState } from 'react'
import UploadPage from './pages/UploadPage'
import ChatPage from './pages/ChatPage'
import './App.css'

function App() {
  const [page, setPage] = useState('upload')

  return (
    <div className="app">
      <nav className="navbar">
        <h1 className="logo">RAGDocs AI</h1>
        <div className="nav-buttons">
          <button
            className={page === 'upload' ? 'active' : ''}
            onClick={() => setPage('upload')}
          >
            Upload
          </button>
          <button
            className={page === 'chat' ? 'active' : ''}
            onClick={() => setPage('chat')}
          >
            Chat
          </button>
        </div>
      </nav>
      <main className="main">
        {page === 'upload' ? <UploadPage /> : <ChatPage />}
      </main>
    </div>
  )
}

export default App
