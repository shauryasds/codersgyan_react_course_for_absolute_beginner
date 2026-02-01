
import './App.css'
import { MyContext } from '../MyContext'
import { useState } from 'react'
import Cmp1 from './Cmp1';
import Cmp2 from './Cmp2';

function App() {
const [count,SetCount]=useState(1);

  return (
   <>
   <MyContext.Provider value={{count,SetCount}}>
 
   <Cmp1></Cmp1>
   <Cmp2></Cmp2>
   </MyContext.Provider>
   </>
  )
}

export default App
