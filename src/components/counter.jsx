import { useState } from "react";
import "./counter.css";

function App() {
  const [count, setcount] = useState(0);

  function addValue() {
    setcount(count + 1);
  }

  function deleteValue() {
    setcount(count - 1);
  }

  function reset() {
    setcount(0);
  }
  const color = {
    backgroundColor: count < 0 ? "red" : "green",
  };

  return (
    <>
      <div className="container">
        <div className="counterCard">
          <h2> Count {count}</h2>
          <div className="counterBtns">
            <button className="cBtn" onClick={addValue} style={color}>
              {" "}
              Add
            </button>
            <button className="cBtn" onClick={deleteValue} style={color}>
              Delete
            </button>
            <button className="cBtn" onClick={reset} style={color}>
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
