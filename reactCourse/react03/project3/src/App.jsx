
import {  useRef } from 'react';
import './App.css'

function App() {
  const ref=useRef(null);
  function control(){
    ref.current.val=5;
    console.log(ref.current.val)
  }
  return (
   <>
    <input type="text"  ref={ref} ></input>
    <div onClick={control}>click me </div>
   
   </>
  )
}

export default App
