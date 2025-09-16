import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [fours, setFours] = useState(0);
  const handleSingle = () => {
    setRuns(runs + 1);
  };
  const handleFour = () => {
    setFours(fours + 1);
    setRuns(runs + 4);
  };
  const handleSix = () => {
    setSixes(sixes + 1);
    setRuns(runs + 6);
  };
  const style = {
    backgroundColor: "pink",
  };
  return (
    <div style={style}>
      <h2>Bangla Batsman</h2>
      <p>Fours: {fours}</p>
      <p>Sixes: {sixes}</p>
      {runs >= 50 && <p>congratulations</p>}
      <p>Score:{runs}</p>
      <button onClick={handleSingle}>Single</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>six</button>
    </div>
  );
}
