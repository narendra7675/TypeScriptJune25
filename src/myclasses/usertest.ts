import {Employee} from "./employeedata";

class User extends Employee {
  constructor(name: string, age: number, salary: number, isActive: boolean) {
    super(name, age, salary, isActive);
  }

  static start(): void {
    let u1 = new User("tom", 20, 11.33, true);
    console.log(u1.name);
    console.log(u1.age);
    console.log(u1.isActive);
    //console.log(u1.salary);//CT error: Property 'salary' is private and only accessible within class 'Employee'.
    console.log(u1.getSalary());
    u1.getUserData(); //protected method + can be accessible in child class.
  }
}
User.start();
