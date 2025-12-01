export class User {
  public name: string;
  public age: number;
  public salary: number;
  readonly shares: number;

  constructor(name: string, age: number, salary: number, shares: number) {
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.shares = shares;
  }

  drive(): void {
    console.log("user is driving: " + this.name);
  }
}

//create the object of User: new keyword:
let u1 = new User("abhi", 30, 12.33, 500);
console.log(u1.name, u1.age); //abhi 30
u1.drive(); //user is driving: abhi
u1.age = 35;
console.log(u1.name, u1.age); //abhi 35
//u1.shares = 30;//CT error//Cannot assign to 'shares' because it is a read-only property.
console.log(u1);
