import { useEffect, useState, useMemo, useCallback } from 'react'
import CounterDisplay from './components/CounterDisplay'
import HistoryList from './components/HistoryList'
import type { HistoryItem, Theme } from './types'
import './App.css'

function App() {
  //USE STATE ->  definir una variable la cual se renderizara al cambiar su estado
  const [count, setCount] = useState(0)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [showHistory, setShowHistory] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')

  // USE CALLBACK ->Memorizar funciones ara evitar renderizados innecesarios
  const addToHistory = useCallback((operation: string, value: number) => {
    setHistory(prev => [...prev, {
      id: Date.now(),
      value,
      operation,
      timestamp: new Date()
    }])
  }, [])
  const handleFactorial = useCallback((internalCount: number): number => {
    if(internalCount === 0) return 1
    if(internalCount > 20) return Infinity // Evitar stack overflow
    return internalCount * handleFactorial(internalCount - 1)
  }, [])





  //  USE MEMO MEMORIZAR -> memorizar varibles para evitar renderizados innecesarios
  const isEven = useMemo(() => count % 2 === 0, [count])
  const factorial = useMemo(() => {
    if (count > 20) return 'Demasiado grande'
    return handleFactorial(count)
  }, [count, handleFactorial])





//USE EFFECT -> definimos una funcion en la cual se realizaran efectos secundarios segun el cambio de algunas variables
  useEffect(() => {
    if (count > 1000000) {
      alert('¡El número ha superado 1000000! siendo '+ count + ' volveremos a iniciar')
      setCount(1)
      addToHistory('Reset por superar el limite límite', 1)
    }
  }, [count, addToHistory])




  
  const handleIncrement = () => {
    const newCount = count + 1
    setCount(newCount)
    addToHistory('Incremento', newCount)
  }

  const handleDecrement = () => {
    if (count > 0) {
      const newCount = count - 1
      setCount(newCount)
      addToHistory('Decremento', newCount)
    }
  }

  const handleFactorialClick = () => {
    const newCount = handleFactorial(count)
    if (typeof newCount === 'number') {
      setCount(newCount)
      addToHistory('Factorial', newCount)
    }
  }

  const handleClear = () => {
    setCount(0)
    addToHistory('Limpiar', 0)
  }

    return (
    <div className={`app ${theme === 'dark' ? 'dark' : ''}`}>
      <div className="main-container">
        <div className="header">
          <h1 className="title">
            React Demo - Contador hasta el millon
          </h1>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="theme-toggle"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
        
        <div className="card">
          <CounterDisplay count={count} isEven={isEven} factorial={factorial} />
          
          <div className="controls">
            <button 
              onClick={handleDecrement} 
              disabled={count === 0}
            >
              -
            </button>
            <button 
              onClick={handleIncrement}
            >
              +
            </button>
            <button 
              onClick={handleFactorialClick} 
              disabled={count > 20}
              className="btn-secondary"
            >
              !
            </button>
            <button 
              onClick={handleClear}
              className="btn-gray"
            >
              clear
            </button>
          </div>

          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="history-toggle"
          >
            {showHistory ? 'Ocultar' : 'Mostrar'} historial
          </button>

          {showHistory && <HistoryList history={history} />}

          
          <div className="info-section">
            <h3>
              Conceptos demostrados:
            </h3>
            <ul>
              <li><strong>useState:</strong> Estado del contador y historial</li>
              <li><strong>useEffect:</strong> Efectos secundarios (límite)</li>
              <li><strong>useMemo:</strong> Valores calculados (par/impar, factorial)</li>
              <li><strong>useCallback:</strong> Funciones memoizadas</li>
              <li><strong>Props:</strong> Paso de datos a componentes hijos</li>
              <li><strong>Renderizado condicional:</strong> Mostrar/ocultar historial</li>
              <li><strong>Eventos:</strong> Manejo de clicks y cambios</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
