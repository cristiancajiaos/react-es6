import { Car } from "./Car";

export class Model extends Car {
  private model: string; 

  constructor(name: string, mod: string) {
    super(name);
    this.model = mod;
  }

  public setModel(mod: string) {
    this.model = mod;
  }

  public getModel() {
    return this.model;
  }

  public show() {
    return `${this.present()}, it is a ${this.getModel()}`;
  }
}