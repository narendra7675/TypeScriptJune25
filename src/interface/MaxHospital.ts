import {IndianMedical} from "./IndianMedical";
import {Medical} from "./Medical";
import {UKMedical} from "./UKMedical";
import {USMedical} from "./USMedical";

//sequence should be, first extend one class, and implementing multiple interfaces.
export class MaxHospital
  extends Medical
  implements UKMedical, USMedical, IndianMedical
{
  min_fee: number = 100;
  //Admin class --> WHO interface:
  billing(): void {
    console.log("maxHospital -- billing ");
  }
  //UNHC method:
  publishMedicalNews(): void {
    console.log("maxHospital -- publishMedicalNews");
  }
  //WHO method:
  covidVaccination(): void {
    console.log("maxHospital -- covidVaccination");
  }
  //common method in all interfaces:
  emergency(): void {
    console.log("common --emergency");
  }
  //USMedical
  oncology(): void {
    console.log("maxHospital -- oncology");
  }
  pedia(): void {
    console.log("maxHospital -- pedia");
  }
  dental(): void {
    console.log("maxHospital -- dental");
  }

  //USMedical
  physio(): void {
    console.log("maxHospital -- physio");
  }
  cardio(): void {
    console.log("maxHospital -- cardio");
  }

  //IndianMedical
  gastro(): void {
    console.log("maxHospital -- gastro");
  }
  ent(): void {
    console.log("maxHospital -- ent");
  }

  //Max: individual methods:
  opt(): void {
    console.log("maxHospital -- opt");
  }

  //override method:
  override research(): void {
    console.log("maxHospital - research");
  }
}
