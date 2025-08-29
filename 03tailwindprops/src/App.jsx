import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './component/Card'

function App() {
  const [count, setCount] = useState(0)
  const userData ={ 
    name:"Suraj kumar",
    age: 21,
    phone: 999999999,
    address:"Delhi dwarka"
  }
  return (
    <>
      <Card userName="cahiaurCode" btnText="Click me " user={ userData} /> 
       <Card userName="Suraj Kumar" user={ userData} /> 
    </>
  )
}

export default App
