
import { useEffect, useState } from 'react'

function Intro({ onComplete }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      onComplete()
    }, 6000)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!visible) return null

  return (
    <div className="intro">
      <div className="intro-content">
        <p className="intro-subtitle">A MOMENT OF ART</p>

        <h1 className="intro-logo">
          AARSA<span>.</span>
        </h1>

        <p className="intro-tagline">
          Every Cup Tells a Story.
        </p>
      </div>
    </div>
  )
}

export default Intro
