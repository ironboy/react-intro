import { useState } from 'react';

export default function Counter({ carMake }) {

  // Create a state variable - a counter
  const [counter, setCounter] = useState(0);

  return <article className="counter">
    <h2>{carMake} {counter}</h2>
    {/* Use onClick to add a click event and
        in this case create an arrow function that
        runs when you click the button */}
    <button onClick={() => counter > 0 && setCounter(counter - 1)}>
      -
    </button>
    <button onClick={() => setCounter(counter + 1)}>
      +
    </button>
  </article>;
}