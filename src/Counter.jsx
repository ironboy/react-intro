export default function Counter({
  carMake,
  counters,
  setter
}) {

  const counter = counters[carMake];

  return <article className="counter">
    <h2>{carMake} {counter}</h2>
    {/* Use onClick to add a click event and
        in this case create an arrow function that
        runs when you click the button */}
    <button onClick={() => counter > 0 && setter({ ...counters, [carMake]: counter - 1 })}>
      -
    </button>
    <button onClick={() => setter({ ...counters, [carMake]: counter + 1 })}>
      +
    </button>x
  </article>;
}