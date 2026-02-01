import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Report() {
    function extract(){
         let input=localStorage.getItem('input') 
         console.log(input)
        input=input.replace(/```json/g,"").replace(/```/g,"") 
        console.log(input);
        input = JSON.parse(input);
        input =  JSON.parse(input);
       
        console.log( typeof input,"input res tyep") 
       
        setData({
            score:input.score,
            positives:input.positives,
            negatives:input.negatives,
            analysis:input.analysis
        })
    }

const [data,setData]=useState({
            score:'',
            positives:[],
            negatives:[],
            analysis:''
        })

    useEffect(()=>{
        extract()
    },[])
  return (
    <div className=" text-white h-screen p-4">
      <div className="  p-6 w-[50%]  m-auto  font-bold rounded-3xl text-6xl text-center bg-white text-blue-700 ">
        Report
      </div>

      <div className=" m-10 flex flex-col md:flex-row justify-around  text-black   ">
        <div className="w-full md:w-[30%]  h-full m-2 bg-blue-400  rounded-full p-16 border-2 text-center flex justify-center flex-col
        ">
          <h1 className="font-bold text-center">Total marks</h1>
          <p className="text-center text-md md:text-7xl">{data.score}/100</p>
        </div>
        <div className="w-full md:w-[70%]  h-full m-2 text-blue-600 border-4 p-10 font-bold flex flex-col justify-center items-stretch rounded-3xl">
          <div className="w-full border-b-2 mb-2 ">
            <h1 className="font-bold text-center text-lg">Positives</h1>
            <p className="text-center text-md">{
                    data.positives.map((val)=><li>{val}</li>)
                    
                }</p>
          </div>
          <div className="text-red-600 font-bold w-full">
            <h1 className="font-bold text-center text-lg">Negatives</h1>
            <p className="text-center text-md">  {data.negatives.map((val)=><li>{val}</li>)}</p>
          </div>
        </div>
      </div>

      <div className="text-black w-full h-[40%]  text-center ">
         <h1 className="font-bold text-center text-lg m-10">Detailed Analysis</h1>
        <p className="font-medium">{
            data.analysis} </p>
      </div>
    </div>
  );
}
