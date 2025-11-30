class Car { constructor(model) { this.model = model; } }
class CarFactory {
  static create(type) {
    const models = { sedan: "Toyota Camry", suv: "Honda CR-V", sport: "Mazda MX-5" };
    return new Car(models[type]);
  }
}
module.exports = CarFactory;