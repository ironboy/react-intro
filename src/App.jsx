import { useState } from 'react';
import Counter from './Counter';

// App is the main component in a React application
// (by convention - it is loaded by main.jsx)
export default function App() {

  const [carMakeCounters, setCarMakeCounters] = useState({
    'Volvo': 0,
    'Volkswagen': 0,
    'Toyota': 0,
    'Mercedes-Benz': 0,
    'Ford': 0,
    'Övriga': 0
  });

  /*let sum = 0;
  for (let count of Object.values(carMakeCounters)) {
    sum += count;
  }*/

  // Sum all counters using the array method reduce
  const sum = Object.values(carMakeCounters)
    .reduce((a, c) => a + c);

  // A component returns JSX (JavaScript XML)
  // - a markup langague very similar to HTML
  //   but you have to close all your tags
  //   variables/expressions are placed within 
  //   curly brackets in JSX
  return <>
    <h1>Bilräknaren</h1>
    <p>För dig som är utskickad att räkna bilar av olika märken vid E6:an.</p>
    {/* Use map to loop through a list/array in React */}
    {Object.keys(carMakeCounters).map((make, i) =>
      <Counter
        key={i}
        carMake={make}
        counters={carMakeCounters}
        setter={setCarMakeCounters}
      />
    )}
    <hr />
    <h3>Totalt antal bilar: {sum}</h3>
  </>;
}