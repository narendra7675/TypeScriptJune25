import {Employee} from "./methodpractice";
let emp = new Employee();
let sal = emp.getSalary("peter");
console.log(sal);
let sal1 = emp.getSalary("narendra");
console.log(sal1); //-1
