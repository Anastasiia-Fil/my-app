import { useState } from "react";

function Fruits() {
  const [fruits, setFruits] = useState(["Apple", "Avocado", "banana"]);

  return (
    <>
      <h2>List of fruits</h2>
      <p>{fruits[0]}</p>
      <p>{fruits[1]}</p>
      <button onClick={() => setFruits([...fruits, "Mango"])}>Add fruit</button>                    
    </>
  );
}

export default Fruits;