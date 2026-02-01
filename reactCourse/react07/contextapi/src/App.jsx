import "./App.css";
import Cmp1 from "./Cmp1";
import Cmp from "./Cmp";
import Cmp2 from "./Cmp2";
import Cmp3 from "./Cmp3";

function App() {
  const user = {
    name: "sds",
  };
  return (
    <div>
      contextr api
      <Cmp user={user}>
        <Cmp1 user={user} />
        <Cmp2 user={user} />
        <Cmp3 user={user} />
      </Cmp>
    </div>
  );
}

export default App;
