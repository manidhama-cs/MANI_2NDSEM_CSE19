import { useState } from "react";

function ClickCounter() {
  const [count, setCount] = useState(0);

  return (
    <section>
      <p>Count: {count}</p>
      <button onClick={() => setCount((current) => current + 1)}>
        Add one
      </button>
    </section>
  );
}

export default ClickCounter;
