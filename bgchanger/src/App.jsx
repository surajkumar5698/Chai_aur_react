import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("grey");

  return (
    <div className='w-full h-screen  transition duration-200 flex' style={{backgroundColor:color}}>

    <div className='fixed flex flex-wrap justify-center bottom-10 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center px-3 py-3 rounded-xl bg-white  gap-4'>
          <button onClick={()=>setColor('red')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "red" }}>Red</button>
          <button onClick={()=>setColor('green')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "green" }}>Green</button>
          <button onClick={()=>setColor('blue')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "blue" }}>Blue</button>
          <button onClick={()=>setColor('olive')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "olive" }}>Olive</button>
          <button onClick={()=>setColor('yellow')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "Yellow" }}>Yellow</button>
          <button onClick={()=>setColor('pink')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "pink" }}>Pink</button>
          <button onClick={()=>setColor('black')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "black" }}>Black</button>
          <button onClick={()=>setColor('purple')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "purple" }}>Purple</button>
          <button onClick={()=>setColor('grey')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "grey" }}>Grey</button>
          <button onClick={()=>setColor('skyblue')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "skyblue" }}>Sky Blue</button>
          <button onClick={()=>setColor('magenta')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "magenta" }}>Magenta</button>
          <button onClick={()=>setColor('orange')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{ background: "orange" }}>Orange</button>
          <button onClick={()=>setColor('olive')} className='text-white font-semibold py-2 px-2 rounded-xl' style={{background:"olive"}}>Olive Green</button>
        </div>  
    </div>  
    </div>
    
  )
}

export default App
