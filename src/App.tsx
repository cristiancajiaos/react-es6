import { useState } from 'react'
import './App.css'
import { Car } from './classes/Car'
import { Model } from './classes/Model';

function App() {
  const myCar = new Car("Ford");

  const myModel = new Model("Ford", "T");

  return (
    <section className="main">
      <p>{myCar.present()}</p>
      <p>{myModel.show()}</p>
    </section>
  )
}

export default App
