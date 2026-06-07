import { useState } from 'react'

function UploadPage() {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {
    if (!file) {
      setStatus('Please select a PDF file first.')
      return
    }

    setLoading(true)
    setStatus('')

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('http://localhost:8000/api/upload/', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setStatus(`Success! "${data.filename}" uploaded. ${data.chunks_created} chunks indexed.`)
      } else {
        setStatus(`Error: ${data.detail}`)
      }
    } catch {
      setStatus('Could not connect to the server. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <h2>Upload a PDF</h2>
      <p className="subtitle">Upload any PDF and it will be indexed for Q&A</p>

      <div className="upload-box">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button onClick={handleUpload} disabled={loading}>
          {loading ? 'Uploading...' : 'Upload & Index'}
        </button>
      </div>

      {status && (
        <p className={`status ${status.startsWith('Error') ? 'error' : ''}`}>
          {status}
        </p>
      )}
    </div>
  )
}

export default UploadPage
