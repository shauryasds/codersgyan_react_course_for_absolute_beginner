import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey:import.meta.env.VITE_GEMINI_API_KEY});



export async function gemini(input,setError) {
  try {
    const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: `
You are an expert AI evaluator analyzing a candidate's interview or test performance.

Input details:
${input}   

Your task:
Generate a structured and personalized performance report in JSON format with the following keys:
{
  "score": "numeric score out of 100 based on overall performance",
  "positives": "list of strong points in concise bullet style",
  "negatives": "list of weak points in concise bullet style",
  "analysis": "detailed paragraph explaining reasoning behind score, improvement areas, and next steps"
}

Scoring logic:
- Consider accuracy, clarity, confidence, and technical depth.
- Be fair and specific — avoid generic statements.
- Keep tone professional but slightly motivating.

Output format:
Return only the JSON object, no extra text.
Example:
{
  "score": 78,
  "positives": ["Good understanding of React fundamentals", "Clean code structure"],
  "negatives": ["Needs stronger backend API design", "Missed optimization in state management"],
  "analysis": "You demonstrated a solid grasp of React, but struggled with backend architecture..."
}
`,
  });
  return response.text;
  } catch (error) {
    console.log(error);
    
    setError("An Error Occured")
  }
}
