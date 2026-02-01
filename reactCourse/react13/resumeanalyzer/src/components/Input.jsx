import React, { useState } from "react";
import { gemini } from "../gemini/gemini";
import { useNavigate } from "react-router-dom";

export default function Input() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  async function submit() {
    setError(null)
        setLoading(true)
      const res = await gemini(input,setError);
      setLoading(false)
      localStorage.setItem("input", JSON.stringify(res));
      navigate("/report");
    
  }
  return (
    <div className="flex justify-center items-center flex-col ">
      <textarea
        name="userInput"
        id="userInput"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className=" text-center font-light border-4 border-blue-500 w-[90vw] h-[30vh] rounded-4xl p-10"
      ></textarea>
      {error && <div
       
        className="p-6 text-red-900 rounded-4xl text-3xl"
       
      >
       {error}
      </div>}
      <button
        onClick={submit}
        className="m-6 p-6 border bg-blue-500 text-white rounded-4xl"
        disabled={loading}
      >
        Submit Your resume
      </button>
      
    </div>
  );
}
