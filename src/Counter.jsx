import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    // const newCount = count + 1;
    setCount(count + 1);
  };
  const counterStyle = {
    border: "2px solid green",
  };
  return (
    <div style={counterStyle}>
      <p>count:{count}</p>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}
