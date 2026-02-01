import { useState } from "react"




function App() {

  const [dark,setDark]=useState(true)
  return (
  <div className={`${dark===true ? "dark": "" }   w-[100vw] h-40 text-3xl bg-amber-600 text-center p-5 dark:bg-black dark:text-white`}>
our first tailwind ka project 
<br/>

        <button onClick={()=>setDark((prev)=>!prev)} className='text-lg m-5 border border-amber-900 p-5 rounded-2xl w-xl'>Change theme</button>

  </div>
  )
}

export default App
