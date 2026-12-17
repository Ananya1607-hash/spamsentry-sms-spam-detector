const steps = [
  ['01', 'Enter SMS', 'Paste the message you want to check.'],
  ['02', 'Send request', 'React sends it securely to FastAPI.'],
  ['03', 'Analyze text', 'TF-IDF transforms text into features.'],
  ['04', 'Get result', 'The ML model identifies SPAM or HAM.'],
]

function HowItWorks() {
  return (
    <section className="workflow-section" id="how-it-works">
      <div className="section-heading">
        <span className="eyebrow">HOW IT WORKS</span>
        <h2>From message to decision</h2>
      </div>
      <div className="workflow-grid">
        {steps.map(([number, title, description]) => (
          <article className="workflow-step" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default HowItWorks
