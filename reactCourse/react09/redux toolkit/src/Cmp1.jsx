import React, { useContext } from 'react'
import { MyContext } from '../MyContext'

function Cmp1() {

    const  {count,SetCount}=useContext(MyContext);
  return (
    <div>Cmp1 
        <div>Your count is = {count}</div>
        <button onClick={()=>SetCount(p=>p+1)}>Increase</button>
    </div>
  )
}

export default Cmp1