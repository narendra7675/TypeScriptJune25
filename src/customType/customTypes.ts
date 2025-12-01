let myusername: string = "tom";
let myage: number = 20;

type userID = string | number;

let myUserId: userID = "naveenautomation";
let customerId: userID = 123;

console.log(myUserId); //naveenautomation

type status = "pending" | "inprogress" | "completed" | 100;
//let orderStatus: status = 'testing'; //Type '"testing"' is not assignable to type 'status'.
let orderStatus: status = "inprogress";

type httpStatus = 400 | 200;

type buttonSize = "small" | "medium" | "large";
let loginBtn: buttonSize = "small";

type User = {
  id: string | number;
  name: string;
  salary: number;
  isActive?: boolean;
  createdAt: Date;
};

let newUser1: User = {
  id: 123,
  name: "peter",
  salary: 12.33,
  createdAt: new Date(), //new Date constructor will be called and it will print the current timestamp.
};

let newUser2: User = {
  id: 'naveen001',
  name: "naveen",
  salary: 14,
  createdAt: new Date(), //new Date constructor will be called and it will print the current timestamp.

//   drive(): void{ //Object literal may only specify known properties, and 'drive' does not exist in type 'User'.

//   }
};
