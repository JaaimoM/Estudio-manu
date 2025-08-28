import type { CounterDisplayProps } from '../types'

function CounterDisplay({ count, isEven, factorial }: CounterDisplayProps) {
  return (
    <div className="counter-display">
      <h3>Valor del contador:</h3>
      
      <div className="count-value">
        {count}
      </div>
      
      <div className="even-odd">
        <span className="even-odd-label">¿Es par?:</span>
        <span className={`even-odd-badge ${isEven ? 'even' : 'odd'}`}>
          {isEven ? 'Sí' : 'No'}
        </span>
      </div>
      
      <div className="factorial-display">
        <span className="factorial-label">Factorial: </span>
        <span className="factorial-value">{factorial}</span>
      </div>
    </div>
  )
}

export default CounterDisplay
