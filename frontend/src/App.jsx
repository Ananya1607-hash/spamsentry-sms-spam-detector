import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SmsChecker from './components/SmsChecker.jsx'
import Result from './components/Result.jsx'
import About from './components/About.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import DatasetAndModel from './components/DatasetAndModel.jsx'
import KnowledgeBase from './components/KnowledgeBase.jsx'
import Footer from './components/Footer.jsx'
import { predictMessage } from './services/api.js'
import './dashboard.css'

function App() {
  const [message, setMessage] = useState('')
  const [resultStatus, setResultStatus] = useState(null)
  const [resultMessage, setResultMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleCheck = async () => {
    const cleanMessage = message.trim()

    if (!cleanMessage || isLoading) return

    setIsLoading(true)
    setResultStatus('loading')
    setResultMessage('')

    try {
      const prediction = await predictMessage(cleanMessage)

      if (prediction === 'SPAM') {
        setResultStatus('spam')
        setResultMessage('This message was classified as SPAM by the backend ML model.')
      } else {
        setResultStatus('ham')
        setResultMessage('This message was classified as HAM (legitimate) by the backend ML model.')
      }
    } catch (error) {
      setResultStatus('error')
      setResultMessage(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setMessage('')
    setResultStatus(null)
    setResultMessage('')
    setIsLoading(false)
  }

  return (
    <>
      <Header />
      <main>
        <Hero />
        <SmsChecker
          message={message}
          setMessage={setMessage}
          onCheck={handleCheck}
          onClear={handleClear}
          isLoading={isLoading}
        />
        <Result status={resultStatus} message={resultMessage} />
        <DatasetAndModel />
        <KnowledgeBase />
        <About />
        <HowItWorks />
      </main>
      <Footer />
    </>
  )
}

export default App
