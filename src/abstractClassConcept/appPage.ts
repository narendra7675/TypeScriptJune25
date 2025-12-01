//what do you mean by abstract class?
//A class which can have the abstract method + non-abstract method also is called the abstract class.
//In interface, we are having only abstract methods.
//whenever you create the abstract method in abstract class, then you have to write abstract keyword. In interface, you don't have ro write but in abstract class, it's a mandatory to write abstract keyword.
//If any class is extending the abstract class, obviously it's a child class responsibilities to implement those abstract methods in parent class.
//Can we write override keyword when it comes to class to class? Yes. But in interface, I can not write it.
//abstract is mandatory to write in abstract class, but override is not mandatory but it's practice to write it.
//can we have abstract class constructor?

//We can not create object of abstract classes.

//abstract class: abstract + non-abstract methods.
//interface: only abstract methods.

export abstract class Page {
  //abstract methods:
  abstract title(): void;
  abstract url(): void;

  //non-abstract methods: with proper method body.
  loadingTime(): void {
    console.log("page loading is around 10 sec");
  }
}

export class LoginPage extends Page {
  override title(): void {
    console.log("login page title");
  }
  override url(): void {
    console.log("login page url -- https:abc.com");
  }
  //Page class says that these abstract methods you have to implement, we have no idea. But how exactly the LoginPage title works, the title in the url you decide, and then you write the method body here.
  override loadingTime(): void {
    console.log("login page loading--2 sec");
  }

  login(username: string, password: string): void {
    console.log("login with: " + username, password);
  }
}

//can not create the object of abstract class:
//let pg = new Page(); //Cannot create an instance of an abstract class.
let lp = new LoginPage();
lp.title();
lp.url();
lp.loadingTime(); //inherited method.
lp.login("admin", "admin@123");
