function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <div className="status-pill"><span></span> AI-powered SMS protection</div>
        <h1>Detecting deception <span>beyond words.</span></h1>
        <p>
          Stay protected from unwanted messages. SpamSentry uses Machine Learning
          to identify suspicious SMS messages and distinguish spam from legitimate communication.
        </p>
        <a className="primary-button" href="#checker">Check your SMS <span aria-hidden="true">→</span></a>
      </div>

      <div className="hero-visual" aria-label="SpamSentry security preview">
        <div className="shield-rings">
          <div className="shield">
            <div className="shield-inner">✓</div>
          </div>
        </div>
        <div className="signal-card signal-card-top">
          <span className="signal-icon">✦</span>
          <div><strong>Smart analysis</strong><small>Text intelligence</small></div>
        </div>
        <div className="signal-card signal-card-bottom">
          <span className="signal-icon">◈</span>
          <div><strong>Protected</strong><small>Real-time screening</small></div>
        </div>
      </div>
    </section>
  )
}

export default Hero
