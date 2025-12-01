export class Customer {
  //singleton pattern: you can create only one object/instance of the class

  private static customer: Customer;

  private constructor() {}

  public static getInstance(): Customer {
    if (Customer.customer === undefined) {
      this.customer = new Customer();
    }
    return this.customer;
  }

  public getInfo(): void {
    console.log("getting customer info");
  }
}

let c1 = Customer.getInstance();
console.log(c1); //Customer {}
let c2 = Customer.getInstance();
console.log(c1 === c2); //true

Customer.getInstance().getInfo();






