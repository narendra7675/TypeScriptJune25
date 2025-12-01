//functionname: add
//params: 2 params
//return type:number
function add(x: number, y: number): number {
  return x + y;
}

let res: number = add(10, 20);
console.log(res);

//function void -- no return keyword
function print(): void {
  console.log("some info...");
}
print();

//return & void can not be together.
//if any function void in nature, then we'll never write return keyword.
function clickElement(element: string) {
  console.log(`click on element: ${element}`);
}
clickElement("loginBtn");

/**
 * This function is checking the element on the page
 * @param element
 * @param timeOut
 * @returns it retuns a boolean value(true/false)
 */
function isElementDisplayed(element: string, timeOut: number): boolean {
  let isElement = true;
  if (isElement) {
    console.log(
      `element is present on the page: ${element} within the time ${timeOut}`
    );
    return true;
  } else {
    console.log("ele not found");
    return false;
  }
}

if (isElementDisplayed("loginLink", 10)) {
  clickElement("loginLink");
}

function getData(): string[] {
  console.log("get data");
  return ["macbook", "imac", "canon"];
}

console.log(getData());

//In JS, never function we generally use it for the if the particular function will never written anything.
//this function will never return anything.
// function getInfo():never{

// }

//1. function will throw an error.
// function throwError(mesg:string):never{
// throw new Error(mesg);
// }

// throwError('browser not found');
//notes:
//1. never means, don't or never return anything.
//2. Error is the existing class in the typescript.
//3. Lets see, my browser name is internet explorer, I don't want to proceed further, I want to throw the error.
//4. my data is equal to null, I don't want to proceed further, I'll simply throw an error.
//5. if any function is returning never, it means there are two possibilities. Either this function throwing some error or this function is giving the infinite loop.

//2. infite loop:
// function keepRunning(): never{
//     while(true){
//         console.log('running.....');
//     }
// }

// keepRunning();

function getUserData(): {} {
  return {
    name: "tom",
    age: 30,
  };
}

let userData = getUserData();
console.log(userData);
