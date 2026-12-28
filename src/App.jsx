import Counter from './Counter';

// An array of common car makes
const carMakes = [
  'Volvo',
  'Volkswagen',
  'Toyota',
  'Mercedes-Benz',
  'Ford',
  'Övriga'
];

// App is the main component in a React application
// (by convention - it is loaded by main.jsx)
export default function App() {
  // A component returns JSX (JavaScript XML)
  // - a markup langague very similar to HTML
  //   but you have to close all your tags
  //   variables/expressions are placed within 
  //   curly brackets in JSX
  return <>
    <h1>Bilräknaren</h1>
    <p>För dig som är utskickad att räkna bilar av olika märken vid E6:an.</p>
    {/* Use map to loop through a list/array in React */}
    {carMakes.map((make, i) =>
      <Counter key={i} carMake={make} />
    )}
  </>;
}