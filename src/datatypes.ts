let username: string = "narendra";

//variableName: username
//type: string
//value: narendra

let marks: number = 12.33;
console.log(marks); //12.33
console.log(typeof marks); //number

let isActive: boolean = true;

//array: dynamic + homogeneous: Only similar data type:
let num: number[] = [10, 20, 30];

let browser: string = ["chrome", "firefox", "edge"];
console.log(browser); //[ 'chrome', 'firefox', 'edge' ]

//Array with generics: <>
let names: Array<string> = ["tom", "peter"];
console.log(names);

//touple: fixed length array: heterogeneous: different type of data
let person: [string, number] = ["tom", 30];
console.log(person);
//person.push(true);//complier time error.
person.push(40);
console.log(person); //[ 'tom', 30, 40 ]

let empData: [string, string, number, number, boolean] = [
  "narendra",
  "Microsoft",
  20,
  12.33,
  true,
];
console.log(empData);

//from the TS: 4.0+ : You can give name for tuple elements:
let employee: [id: number, name: string, salary: number, isActive: boolean] = [
  101,
  "tom",
  34.55,
  false,
];
console.log(employee);

//enum: collection of constants:
enum Browser {
  chrome = "google chrome",
  firefox = "mozilla firefox",
  edge = "MS edge",
  safari = "apple safari",
}
console.log(Browser.chrome); //google chrome

enum Env {
  QA = "qa",
  DEV = "dev",
  UAT = "uat",
  PROD = "prod",
  PQA = 5,
}
console.log(Env.QA); //qa
console.log(Env.PQA); //5s

//any: is also datatype:

let data: any = 45;
data = "playwright";
data = 120;
console.log(data); //120
//because of any datatype, I can write any data.

//unknown: I have no idea what is the value of that.

let value: unknown = "hello";
//console.log(value.length);//compiler error:
//why: it doesn't know what is the datatype:
//This is totally unknow. I have no idea what is the type of this. directly can not check.
//if you want to check the type then, you can if === condition.

if (typeof value === "string") {
  console.log(value.length); //5
}
