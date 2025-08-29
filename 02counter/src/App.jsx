import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [count, setCount] = useState(0)

  const addValue = () => { 
    if (count<20) { 
      setCount(count+1);
    }
  }
  const removeValue = () => { 
    if (count > 0) { 
      setCount(count-1);
    }
  }

  return (
    <>
      <h2>Chai aur react</h2>
      <h2>counter value ={ count}</h2>
      <button onClick={addValue} className='btn btn-success'>Add value { count}</button>
      <button onClick={removeValue} className='btn btn-danger'>Remove value {count}</button>
      <footer>Footer{ count}</footer>
    </>
  )
}

export default App
