 
import { useCallback, useState } from 'react'
import './App.css'
import Count from './Count'
import Demo from './Demo';

function App() { 
const [value,setValue]=useState(0);

const f=useCallback(()=>{
  console.log("hello")
},[])
  return (
   <>
   <button onClick={()=>setValue(p=>p+1)}>click to update the prop</button>
   <Count name={value}></Count>
   <Demo f={f}></Demo>
   </>
  )
}

export default App
