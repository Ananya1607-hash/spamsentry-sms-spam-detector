function Result({ status, message }) {
  if (!status) return null

  const isLoading = status === 'loading'
  const isError = status === 'error'
  const isPending = status === 'pending'
  const isModelUnavailable = isError && /model|trained/i.test(message)
  const isConnectionUnavailable = isError && /connect|server|running/i.test(message)

  return (
    <div className={`result-card ${status}`} role="status" aria-live="polite">
      {isLoading ? (
        <><span className="spinner" aria-hidden="true"></span><div><strong>Analyzing message</strong><p>Please wait while the server processes your SMS.</p></div></>
      ) : isError ? (
        <><span className="result-symbol">!</span><div><strong>{isModelUnavailable ? 'Prediction unavailable' : isConnectionUnavailable ? 'Connection unavailable' : 'Request failed'}</strong><p>{message}</p></div></>
      ) : isPending ? (
        <><span className="result-symbol">◷</span><div><strong>Prediction pending</strong><p>{message}</p></div></>
      ) : (
        <><span className="result-symbol">{status === 'spam' ? '!' : '✓'}</span><div><strong>{status === 'spam' ? 'SPAM detected' : 'HAM — legitimate message'}</strong><p>{message}</p></div></>
      )}
    </div>
  )
}

export default Result
