import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [joke, setJoke] = useState("");
  const [error, setError] = useState(false);
  const [lodaing, setLoading] = useState(true);

  async function fetcher() {
    setLoading(true);

    try {
      const res = await fetch(
        "https://official-joke-api.appspot.com/random_joke"
      );
      console.log(res,"res");

      if (!res?.ok) { 
        setError(false);
         setLoading(false);
        return;
      }
      const data = await res.json();

      console.log(data);
      setJoke(data);
      setLoading(false);
    } catch {
      setError(true);
    }
  }

  useEffect(() => {
    fetcher();
  }, []);

  return (
    <>
      <div>Joke App </div>
      today's joke is- <br />
      {!lodaing && !error && (
        <div>
          {joke?.setup}
          {joke?.punchline}
        </div>
      )}

      {error && <div>
        Sorry an error occured
      </div> }
    </>
  );
}

export default App;
