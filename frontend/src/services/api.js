const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

export async function predictMessage(message) {
  let response
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), 10000)

  try {
    response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message }),
      signal: controller.signal,
    })
  } catch {
    throw new Error(
      'Unable to connect to the SpamSentry server. Please ensure the FastAPI backend is running and try again.',
    )
  } finally {
    window.clearTimeout(timeoutId)
  }

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok) {
    const serverMessage = data?.detail || data?.message
    throw new Error(serverMessage || `The server returned HTTP ${response.status}.`)
  }

  if (!data || typeof data.prediction !== 'string') {
    throw new Error('The server returned an unexpected response. Expected a prediction field.')
  }

  const prediction = data.prediction.trim().toUpperCase()

  if (prediction !== 'SPAM' && prediction !== 'HAM') {
    throw new Error('The server returned an invalid prediction. Expected SPAM or HAM.')
  }

  return prediction
}
