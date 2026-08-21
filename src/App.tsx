import { useEffect, useState } from 'react'
import { getHealth } from './lib/api'

function App() {
  const [status, setStatus] = useState<'checking' | 'ok' | 'error'>('checking')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getHealth()
      .then(() => setStatus('ok'))
      .catch((err: Error) => {
        setStatus('error')
        setError(err.message)
      })
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-semibold">NBA Predictor</h1>
        <p className="text-slate-400">
          Backend connection:{' '}
          {status === 'checking' && <span className="text-yellow-400">checking…</span>}
          {status === 'ok' && <span className="text-green-400">connected</span>}
          {status === 'error' && <span className="text-red-400">failed ({error})</span>}
        </p>
      </div>
    </div>
  )
}

export default App
