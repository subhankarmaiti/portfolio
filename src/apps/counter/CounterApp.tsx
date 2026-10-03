import { useState } from 'react'

export default function CounterApp() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter">
      <output className="counter-value">{count}</output>
      <div className="actions">
        <button className="button" onClick={() => setCount(count - 1)}>
          − 1
        </button>
        <button className="button" onClick={() => setCount(0)}>
          Reset
        </button>
        <button className="button primary" onClick={() => setCount(count + 1)}>
          + 1
        </button>
      </div>
    </div>
  )
}
