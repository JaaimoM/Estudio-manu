import type { HistoryListProps } from '../types'

function HistoryList({ history }: HistoryListProps) {
  return (
    <div className="history-list">
      <h3>Historial de operaciones:</h3>

      {history.length === 0 ? (
        <p style={{textAlign: 'center', color: '#6b7280', padding: '1rem 0'}}>
          No hay operaciones registradas aún.
        </p>
      ) : (
        <ul>
          {history.slice(-5).reverse().map((item) => (
            <li key={item.id}>
              <span className="operation">
                {item.operation}: {item.value}
              </span>
              <small className="timestamp">
                {item.timestamp.toLocaleTimeString()}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default HistoryList
