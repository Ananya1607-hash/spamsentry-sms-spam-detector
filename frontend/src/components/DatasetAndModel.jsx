import { useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

function DatasetAndModel() {
  const [health, setHealth] = useState(null)

  useEffect(() => {
    let isActive = true

    fetch(`${API_BASE_URL}/health`)
      .then((response) => response.json())
      .then((data) => {
        if (isActive) setHealth(data)
      })
      .catch(() => {
        if (isActive) setHealth({ status: 'unavailable', model_loaded: false })
      })

    return () => {
      isActive = false
    }
  }, [])

  const modelReady = health?.model_loaded === true

  return (
    <section className="model-section" id="model-details">
      <div className="section-heading">
        <span className="eyebrow">DATASET & MODEL</span>
        <h2>Knowledge base status</h2>
        <p>Baseline information about the attached SpamSentry ML pipeline.</p>
      </div>

      <div className="model-grid">
        <article className="model-card">
          <span className="model-label">Dataset</span>
          <h3>UCI SMS Spam Collection</h3>
          <p>Public SMS dataset containing spam and legitimate message examples.</p>
        </article>

        <article className="model-card">
          <span className="model-label">Pipeline</span>
          <h3>TF-IDF + Logistic Regression</h3>
          <p>Text features are converted to numerical values before binary classification.</p>
        </article>

        <article className="model-card">
          <span className="model-label">Backend model</span>
          <h3 className={modelReady ? 'ready-text' : 'pending-text'}>
            {modelReady ? 'Attached and ready' : 'Loading or unavailable'}
          </h3>
          <p>
            {modelReady
              ? 'The model and TF-IDF vectorizer are loaded by FastAPI.'
              : 'FastAPI could not confirm that both model artifacts are loaded.'}
          </p>
        </article>

        <article className="model-card">
          <span className="model-label">Evaluation</span>
          <h3>Results pending confirmation</h3>
          <p>Accuracy, precision, recall, F1-score and confusion matrix should be added only after an actual model evaluation.</p>
        </article>
      </div>
    </section>
  )
}

export default DatasetAndModel
