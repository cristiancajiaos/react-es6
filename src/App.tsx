
import { Car } from './classes/Car'
import { Model } from './classes/Model';
import { name, age } from './constants/Constants';
import message from './constants/Message';

var foo = 1;

function App() {
  /* Classes */
  const myCar = new Car("Ford");
  const myModel = new Model("Ford", "T");

  /* Arrow Functions */
  const greeting = (name: string) => `Hello, ${name}`;

  /* Variables */
  let bar = 2;
  const baz = 3;

  /* .map() method */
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

  /* Destructuring Objects */
  const person = {
    firstName: 'Perico',
    lastName: 'De Los Palotes',
    age: 50
  };

  let {firstName, lastName, age, country = 'Norway'} = person;

  /* Spread operator with array */
  const numbersOne = [1,2,3];
  const numbersTwo = [4,5,6];
  const numbersCombined = [...numbersOne, ...numbersTwo];

  const [one, two, ...rest] = numbersCombined;

  /* Spread operator with objects */
  const otherCar = {
    brand: 'Ford',
    model: 'Mustang',
    color: 'red'
  };

  const otherCarMode = {
    type: 'car',
    year: 2021,
    color: 'yellow'
  };

  const newCar = {...otherCar, ...otherCarMode};

  /* Modules */

  const newName = name;
  const newAge = age;

  const fooMessage = message;

  /* Ternary Operator */

  const otherAge = 20;

  /* Template Strings */

  const anotherName = 'John';
  const anotherLastName = 'Doe';
  const anotherAge = 30;

  const variousLines = `
    <div>
      <p>Line 1</p>
    </div>
    <div>
      <p>Line 2</p>
    </div>
    <div>
      <p>Line 3</p>
    </div>
  `;

  const moreLines = `
   John:
     Hello, how are you?
   Jane:
     I'm fine, thanks!  
  `

  const items = ['apple', 'banana', 'orange'];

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

      <hr/>

      <h2>Destructuring Objects</h2>
      <p>firstName: {firstName}</p>
      <p>lastName: {lastName}</p>
      <p>age: {age}</p>
      <p>Comes from: {country}</p>

      <hr/>

      <h2>Spread operator with arrays</h2>
      <h3>Example 1</h3>
      <ul>
        {numbersCombined.map(number => 
          <li key={number}>{number}</li>
        )}
      </ul>

      <h3>Example 2</h3>
      <p>One: {one}</p>
      <p>Two: {two}</p>
      <p>Rest:</p>
      <ul>
        {rest.map(number => 
          <li key={number}>{number}</li>
        )}
      </ul>

      <hr/>

      <h2>Spread operator with objects</h2>
      <p>Brand: {newCar.brand}</p>
      <p>Model: {newCar.model}</p>
      <p>Color: {newCar.color}</p>
      <p>Type: {newCar.type}</p>
      <p>Year: {newCar.year}</p>

      <hr/>

      <h2>Modules</h2>
      <p>New name: {newName}</p>
      <p>New Age: {newAge}</p>
      <p>Message: {message()}</p>

      <hr/>

      <h2>Ternary Operator</h2>
      <p>{otherAge >= 18 ? 'This user is over 18' : 'This user is under 18'}</p>

      <hr/>

      <h2>Template Strings</h2>
      <p>{`Hi, I'm ${anotherName} ${anotherLastName}. I'm ${anotherAge} years old.`}</p>

      {`${variousLines}`}

      {`${moreLines}`}

      <p>you have {items.length} items</p>
      <p>{items.map(item => ` - ${item}`).join('\n')}</p>

    </section>
  )
}

export default App
