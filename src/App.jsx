import { useState } from 'react';

// App is the main component in a React application
// (by convention - it is loaded by main.jsx)
export default function App() {

  // Create a state variable - a counter
  const [counter, setCounter] = useState(0);

  // A component returns JSX (JavaScript XML)
  // - a markup langague very similar to HTML
  //   but you have to close all your tags
  //   variables/expressions are placed within 
  //   curly brackets in JSX
  return <>
    <h1>Hello world!</h1>
    <p>We are learning React.</p>
    <h2>Counter: {counter}</h2>
    {/* Use onClick to add a click event and
        in this case create an arrow function that
        runs when you click the button */}
    <button onClick={() => counter > 0 && setCounter(counter - 1)}>
      -
    </button>
    <button onClick={() => setCounter(counter + 1)}>
      +
    </button>
  </>;
}