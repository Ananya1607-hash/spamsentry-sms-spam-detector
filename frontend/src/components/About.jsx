const technologies = [
  ['React.js', 'Responsive user interface'],
  ['FastAPI', 'High-speed Python API'],
  ['TF-IDF', 'Text feature extraction'],
  ['Logistic Regression', 'Spam classification'],
]

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading section-heading-left">
        <span className="eyebrow">UNDER THE HOOD</span>
        <h2>Built with modern technology</h2>
      </div>
      <div className="technology-grid">
        {technologies.map(([name, description]) => (
          <article className="technology-card" key={name}>
            <div className="technology-icon">✦</div>
            <h3>{name}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default About
