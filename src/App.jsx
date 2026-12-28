import Counter from './Counter';

// Volvo, Volkswagen, Toyota, Mercedes-Benz och Ford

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
    <Counter carMake="Volvo" />
    <Counter carMake="Volkswagen" />
    <Counter carMake="Toyota" />
    <Counter carMake="Mercedes-Benz" />
    <Counter carMake="Ford" />
    <Counter carMake="Övriga" />
  </>;
}