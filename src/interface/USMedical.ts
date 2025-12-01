import {UNHC} from "./UNHC";
import {WHO} from "./who";

export interface USMedical extends WHO, UNHC {
  min_fee: number; //no initialization - only declaration.
  //only method declaration - no method body -- abstract methods.
  physio(): void;
  cardio(): void;
  emergency(): void;
}

//NOTES:
//in interface, method body is not allowed.
//interface can't take any decision and can not define any business logic.

//these are the prototypes. If these are designed, you must have to implement in class.
//can we create an object of interfaces? NO.
//we can not create the object/instance of the interface

//what are we getting from the interfaces? How exactly helping me actually?
//interface is actually forcing us to implement the method compulsory in your implemented class or child class.

//what is the advantage of this?
//the advantage is that, tomorrow if one more hospital is coming, and they really want to open a hospital in US then they must have to implement USMedical prototypes.

//a method which does not have any method body, it is called abstract method.
//in the interface, all the methods are abstract in nature//100% abstraction.
