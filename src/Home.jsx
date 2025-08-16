import { useEffect, useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  // Run only one time when page loads
  useEffect(() => {
    alert("Welcome! Click the button to increase the count.");
  }, []);

  // Run every time count changes
  useEffect(() => {
    console.log("Current count:", count);
  }, [count]);

  return (
    <div>
      <h2>Home Page</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default Home;