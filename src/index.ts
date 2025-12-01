let age: number = 30;
console.log(age);

let username: string = "tom";
console.log(username);

function add(a: number, b: number): number {
  console.log(a + b);
  return a + b;
}

let sum: number = add(20, 40);
console.log(sum);
//add('devi', 30);//compiler time error.
