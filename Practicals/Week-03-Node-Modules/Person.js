export default class Person {
  constructor(name, age, email) {
    Object.assign(this, { name, age, email });
  }

  getPersonInfo() {
    const { name, age, email } = this;
    return { Name: name, Age: age, Email: email };
  }
}
