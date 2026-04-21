import { useEffect, useState } from 'react'

export function HomePage() {
  const [count, setCount] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [intervalVersion, setIntervalVersion] = useState(0)

  useEffect(() => {
    document.title = `Kliku: ${count}`
  }, [count])

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((current) => current + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [intervalVersion])

  const resetInterval = () => {
    setSeconds(0)
    setIntervalVersion((current) => current + 1)
  }

  return (
    <section>
      <h2>useState + useEffect</h2>
      <p className="note">
        useState drzi data komponenty, useEffect reaguje na zmenu a umi i cleanup.
      </p>

      <div className="card">
        <div className="stack">
          <strong>Count:</strong>
          <span>{count}</span>
          <button onClick={() => setCount((current) => current + 1)}>
            Pridat +1
          </button>
          <button
            onClick={() => {
              setCount(0)
              setSeconds(0)
            }}
          >
            Reset
          </button>
        </div>

        <p className="note">Komponenta bezi: {seconds} s</p>
      </div>
    </section>
  )
}
