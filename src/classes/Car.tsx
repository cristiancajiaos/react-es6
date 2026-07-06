export class Car {
  public brand: string;

  constructor(name: string) {
    this.brand = name;
  }

  setBrand(name: string) {
    this.brand = name;
  }

  getBrand() {
    return this.brand;
  }

  present() {
    return `I have a ${this.getBrand()}`
  }
}