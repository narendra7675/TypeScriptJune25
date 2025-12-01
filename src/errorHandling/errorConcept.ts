// function m1(){
//     console.log('m1 method...');
//     m2();
// }
// function m2(){
//     console.log('m2 method...');
//     m3();
// }
// function m3(){
//     console.log('m3 method...');
//     throw new Error('---some error---')
// }

// m1();

//amazon
function m1() {
  console.log("m1 method...");
  m2();
}

//amazon
function m2() {
  console.log("m2 method...");
  try {
    m3();
  } catch (error) {
    console.log(error);
  }
  finally{ //either error is coming or not, the finally block will always execute.
    console.log('logout');
  }
}

//bank application:
function m3() {
  console.log("m3 method...");
  throw new Error("---some error---");
}

m1();
