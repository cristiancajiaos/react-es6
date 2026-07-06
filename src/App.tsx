
import { Car } from './classes/Car'
import { Model } from './classes/Model';

var foo = 1;

function App() {
  /* Clases */
  const myCar = new Car("Ford");
  const myModel = new Model("Ford", "T");

  /* Funciones Arrow */
  const greeting = (name: string) => `Hello, ${name}`;

  /* Variables */
  let bar = 2;
  const baz = 3;

  /* Método .map() */
  const numbers = [1,2,3,4];
  const doubledNumbers = numbers.map(x => x * 2);

  /* Destructuring Arrays */
  const vehicles = ['mustang', 'f-150', 'expedition'];
  const [car, truck, suv] = vehicles;

  function dateInfo(dat: Date) {
    const d = dat.getDate();
    const m = dat.getMonth() + 1;
    const y = dat.getFullYear();

    return [d, m, y]
  }

  const [date, month, year] = dateInfo(new Date());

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

      <hr/>

      <h2>Destructuring Arrays</h2>
      <h3>Example 1</h3>
      <p>Car: {car}</p>
      <p>Truck: {truck}</p>
      <p>SUV: {suv}</p>

      <h3>Example 2</h3>
      <p>Date of Today: {date}</p>
      <p>Month of Today: {month}</p>
      <p>Year of Today: {year}</p>


    </section>
  )
}

export default App
