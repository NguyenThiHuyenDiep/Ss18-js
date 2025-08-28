import { useReducer } from "react";

type State = {
  count: number;
};

type Action = {
  type: "INCREASE";
};

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "INCREASE":
      return { count: state.count + 1 };
    default:
      return state;
  }
};

function Increase() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={() => dispatch({ type: "INCREASE" })}>
        Increase
      </button>
    </div>
  );
}

export default Increase;