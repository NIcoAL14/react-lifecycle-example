import { useState, useEffect } from 'react'

function Lifecycle() {
  // Ctrl Alt L
  const [count, setCount] = useState(0)
  console.log('🚀 ~ Lifecycle ~ count:', count)

  useEffect(() => {
    console.log('Componente Montado')

    // clean up function
    return () => {
      console.log('Componente Desconectado')
    }
  }, [])

  useEffect(() => {
    console.log('Componente Actualizado')
  }, [count])

  return (
    <div>
      <p>
        Current Count: <span>{count}</span>
      </p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  )
}

export default Lifecycle
