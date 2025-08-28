// Tipos compartidos para toda la aplicación

// Interface para un item del historial
export interface HistoryItem {
  id: number
  value: number
  operation: string
  timestamp: Date
}

// Interface para las props del CounterDisplay
export interface CounterDisplayProps {
  count: number
  isEven: boolean
  factorial: number | string
}

// Interface para las props del HistoryList
export interface HistoryListProps {
  history: HistoryItem[]
}

// Tipo para el tema de la aplicación
export type Theme = 'light' | 'dark'
