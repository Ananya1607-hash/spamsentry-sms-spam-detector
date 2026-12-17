function Header() {
  return (
    <header className="header">
      <a className="brand" href="#home" aria-label="SpamSentry home">
        <span className="brand-mark" aria-hidden="true">S</span>
        <span>SpamSentry</span>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#model-details">Knowledge Base</a>
        <a href="#about">About</a>
        <a href="#how-it-works">How It Works</a>
      </nav>
    </header>
  )
}

export default Header
