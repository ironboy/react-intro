import { useState } from 'react';

export default function App() {

  // Create a state variable - a counter
  const [counter, setCounter] = useState(0);

  function addOneToCounter() {
    setCounter(counter + 1);
  }

  return <>
    <h1>Hello world!</h1>
    <p>We are learning React.</p>
    <h2>Counter: {counter}</h2>
    <button onClick={addOneToCounter}>+</button>
  </>;
}