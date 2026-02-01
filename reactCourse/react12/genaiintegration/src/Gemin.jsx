import { GoogleGenAI } from "@google/genai";
import { useState } from "react";


export default function Gemin() {
    // console.log(import.meta.env.VITE_GEMINI_API_KEY,"api")
const ai = new GoogleGenAI({
    apiKey:import.meta.env.VITE_GEMINI_API_KEY
});
const [message,setMessage]=useState("Response arha hai!!");

async function main() {
    setMessage("")
  const response = await ai.models.generateContentStream({
    model: "gemini-2.5-pro",
    contents: "tell me about react ",
  });
  let ans=""
   for await (const chunk of response) {
    ans+=chunk.text  //hello shaurya
    setMessage(ans)
  }
}

  return (
   <>
   
    <div>Gemin in True Power </div>
<div>response from llm</div>
<div>{message}</div>
    <button onClick={main}>Click to ask Ai </button>
   </>
  )
}
