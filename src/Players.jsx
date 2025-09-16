import { useEffect, useState } from "react";

export default function Players() {
  const [players, setPLayers] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setPLayers(data));
  }, []);

  return (
    <div className="users">
      <h2>Player:{players.length}</h2>
    </div>
  );
}
