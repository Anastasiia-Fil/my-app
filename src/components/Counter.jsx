import {useState, useEffect}  from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  useEffect(() => {}, [])
  useEffect(() => {
    console.log("always rendering...");
  }, [])
    useEffect(() => {
    console.log("initial rendering...");
  }, [])
   useEffect(() => {
    console.log("count updated...")
    document.title = `Count: ${count}`;
  }, [count])

  return (
    <div>
      <h1>Counter application</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;