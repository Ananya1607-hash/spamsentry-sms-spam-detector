function SmsChecker({ message, setMessage, onCheck, onClear, isLoading }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    onCheck()
  }

  return (
    <section className="checker-section" id="checker">
      <div className="section-heading">
        <span className="eyebrow">SMS DETECTOR</span>
        <h2>Check a message</h2>
        <p>Paste any SMS below to inspect its legitimacy.</p>
      </div>

      <form className="checker-card" onSubmit={handleSubmit}>
        <label htmlFor="sms-message">SMS message</label>
        <textarea
          id="sms-message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Paste your SMS message here..."
          maxLength={1000}
        />
        <div className="checker-footer">
          <span className="character-count">{message.length} / 1000 characters</span>
          <div className="checker-actions">
            <button className="clear-button" type="button" onClick={onClear}>Clear</button>
            <button className="submit-button" type="submit" disabled={isLoading || !message.trim()}>
              {isLoading ? 'Checking...' : 'Check Message'}
              {!isLoading && <span aria-hidden="true">→</span>}
            </button>
          </div>
        </div>
      </form>
    </section>
  )
}

export default SmsChecker
