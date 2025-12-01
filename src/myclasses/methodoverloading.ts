//method overloading:
//multiple methods: same name

class Calc {
  //overloaded mehtods: signatures/prototype: no method body:
  add(a: number, b: number): number;
  add(a: string, b: string): string;
  add(a: string, b: boolean): string;
  add(a: number, b: boolean): string;

  //single implementation only: with the body:
  add(a: any, b: any): any {
    return a + b;
  }
}

let c1 = new Calc();
let re1 = c1.add(10, 20);
console.log(re1); //30
let re2 = c1.add("hello", "playwright");
console.log(re2); //helloplaywright

let re3 = c1.add("tom", true);
console.log(re3); //tomtrue

let re4 = c1.add(100, true);
console.log(re4); //101

class EComm {
  search(name: string, color: string): string[];
  search(name: string, price: number): string[];
  search(name: string, price: number, seller: string): string[];
  search(name: string, price: number, seller: string, zip: number): string[];

  search(
    name: string,
    colorOrPrice: string | number,
    seller?: string,
    zip?: number
  ): string[] {
    console.log("searching the product");
    console.log(`${name} - ${colorOrPrice} - ${seller} - ${zip}`);
    return ["macbook pro", "imac", "ipad"];
  }
}
let ec = new EComm();
ec.search("macbook pro", "white");
ec.search("macbook pro", 1000);
ec.search("imac", 400, "amazon");
ec.search("canon", 500, "amazon", 524228);
//ec.search('apple', 'black', 'flipkart', 524228);//error/this combination is not given as a signature/prototype.

function login(username: string, password: string): boolean;
function login(username: string, password: string, role: string): boolean;
function login(username: string, otp: number): boolean;

function login(
  username: string,
  passwordOrOtp: string | number,
  role?: string
): boolean {
  if (username && passwordOrOtp) {
    if (typeof passwordOrOtp === "number") {
      console.log(`login with username: ${username} and otp: ${passwordOrOtp}`);
      return true;
    } else if (role) {
      console.log(
        `login with username: ${username} and password: ${passwordOrOtp} and role: ${role}`
      );
      return true;
    } else {
      console.log(`login with username: ${username} and otp: ${passwordOrOtp}`);
      return true;
    }
  } else {
    console.log("invalid credentials ....");
    return false;
  }
}

let login1 = login("narendra", "naren@123", "admin");
console.log(login1);
let login2 = login("admin", "admin@123");
//let loginError = login('admin', 9090, 'seller');//compiler error
let login3 = login("admin", 9090);
