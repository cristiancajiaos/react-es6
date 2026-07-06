
import { Car } from './classes/Car'
import { Model } from './classes/Model';

var foo = 1;

function App() {
  const myCar = new Car("Ford");

  const myModel = new Model("Ford", "T");

  const greeting = (name: string) => `Hello, ${name}`;

  let bar = 2;

  const baz = 3;

  const numbers = [1,2,3,4];
  const doubledNumbers = numbers.map(x => x * 2);

  return (
    <section className="main">
      <h2>Classes</h2>
      <p>{myCar.present()}</p>
      <p>{myModel.show()}</p>

      <hr/>

      <h2>Arrow Functions</h2>
      <p>{greeting('Perico')}</p>

      <hr/>

      <h2>Variables</h2>
      <p>foo: {foo}, bar: {bar}, baz: {baz}</p>

      <hr/>

      <h2>.map() Function</h2>
      <p>Numbers:</p>
      <ul>
        {numbers.map(number => 
          <li key={number}>{number}</li>
        )}
      </ul>
      <p>Doubled numbers:</p>
      <ul>
        {doubledNumbers.map(number => 
          <li key={number}>{number}</li>
        )}
      </ul>

    </section>
  )
}

export default App
