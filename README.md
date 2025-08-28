# React Demo - Conceptos Básicos

Esta aplicación demuestra los conceptos fundamentales de React de manera interactiva y educativa.

## 🏗️ Estructura del Proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── CounterDisplay.tsx   # Componente hijo que recibe props
│   └── HistoryList.tsx      # Componente para mostrar listas
├── types/               # Tipos TypeScript compartidos
│   └── index.ts
├── App.tsx              # Componente principal
├── App.css              # Estilos de la aplicación
└── main.tsx             # Punto de entrada
```

## 🎯 Conceptos Demostrados

### **Componentes y Props**
- **`CounterDisplay`**: Componente hijo que recibe datos del padre
- **`HistoryList`**: Componente que maneja arrays y renderizado de listas
- **Props**: Paso de datos de padre a hijo
- **Renderizado condicional**: Mostrar/ocultar elementos según el estado

### **Hooks de React**
- **`useState`**: Manejo de estado local
- **`useEffect`**: Efectos secundarios (límites, tema)
- **`useMemo`**: Memoización de valores calculados
- **`useCallback`**: Memoización de funciones

### **Estado y Renderizado**
- **Estado múltiple**: Contador, historial, tema, visibilidad
- **Renderizado automático**: React actualiza la UI cuando cambia el estado
- **Optimización**: Evitar re-renders innecesarios

### **TypeScript**
- **Interfaces**: Definición de tipos para props
- **Tipos union**: `number | string`
- **Importación de tipos**: Organización de tipos compartidos

## 🚀 Cómo Funciona

1. **Estado del Padre**: El componente `App` maneja todo el estado
2. **Props a Hijos**: Los datos se pasan a `CounterDisplay` y `HistoryList`
3. **Actualización Automática**: Cuando cambia el estado, los componentes hijos se actualizan
4. **Renderizado Condicional**: Elementos se muestran/ocultan según el estado

## 📚 Conceptos Clave Explicados

### **Props (Properties)**
Los props son datos que se pasan de un componente padre a un componente hijo. Son inmutables y permiten la comunicación entre componentes.

```tsx
// Padre pasa datos
<CounterDisplay count={count} isEven={isEven} factorial={factorial} />

// Hijo recibe y usa los datos
function CounterDisplay({ count, isEven, factorial }: CounterDisplayProps) {
  return <div>Valor: {count}</div>
}
```

### **Estado (State)**
El estado es la memoria de un componente. Cuando cambia, React re-renderiza automáticamente.

```tsx
const [count, setCount] = useState(0)
// count: valor actual
// setCount: función para cambiar el valor
```

### **Efectos (Effects)**
Los efectos permiten realizar acciones secundarias como llamadas a APIs, suscripciones, etc.

```tsx
useEffect(() => {
  // Se ejecuta cuando cambia count
  if (count > 1000000) {
    alert('¡Límite alcanzado!')
  }
}, [count]) // Dependencias
```

## 🎨 Características de la UI

- **Tema claro/oscuro**: Cambio dinámico de apariencia con Tailwind Dark Mode
- **Diseño responsive**: Adaptable a diferentes tamaños de pantalla
- **Animaciones**: Transiciones suaves y efectos hover con Tailwind
- **Información educativa**: Explicaciones integradas en la UI
- **Gradientes y sombras**: Efectos visuales modernos
- **Componentes reutilizables**: Clases CSS personalizadas con @layer

## 🛠️ Tecnologías Utilizadas

- **React 18**: Biblioteca de UI
- **TypeScript**: Tipado estático
- **Vite**: Herramienta de construcción
- **Tailwind CSS**: Framework de CSS utility-first
- **PostCSS**: Procesador de CSS

## 📖 Para Aprender Más

- [Documentación oficial de React](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks](https://react.dev/reference/react/hooks)
