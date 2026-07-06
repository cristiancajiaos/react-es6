
import { Car } from './classes/Car'
import { Model } from './classes/Model';

var foo = 1;

function App() {
  const myCar = new Car("Ford");

  const myModel = new Model("Ford", "T");

  const greeting = (name: string) => `Hello, ${name}`;

  let bar = 2;

  const baz = 3;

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

    </section>
  )
}

export default App
