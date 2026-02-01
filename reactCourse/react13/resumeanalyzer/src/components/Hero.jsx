import React from 'react'

export default function Hero() {
  return (
    <div className='h-[40vh] text-black flex justify-center items-center flex-col '>
        <h1 className='font-extrabold text-xl lg:text-7xl flex justify-center items-center m-10 p-10 mb-2 flex-col  md:flex-row  '>Ai Based Resume 
            <span className='text-blue-700 text-xl lg:text-7xl'> Analysis</span>
        </h1>
        <p className=' text-md lg:text-lg rounded-2xl   w-[40%] text-center font-serif'>Paste your resume in natural language and get your report</p>
    </div>
  )
}
