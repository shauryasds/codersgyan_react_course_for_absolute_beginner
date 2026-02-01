import { useSelector, useDispatch } from "react-redux";
import { decrement, increment, incrementByAmount } from "../Slices/CounterSlice";

export function Counter() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <div>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <span>{count}</span>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(incrementByAmount(15))}>Increment by 15 </button>
      </div>
    </div>
  );
}
