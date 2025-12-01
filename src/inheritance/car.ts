export class Car {
  //   public name: string;
  //   public color: string;
  //   public price: number;

  //   constructor(name: string, color: string, price: number) {
  //     this.name = name;
  //     this.color = color;
  //     this.price = price;
  //   }

  start(): void {
    console.log("car start");
  }

  stop(): void {
    console.log("car stop");
  }
}

export class BMW extends Car {
  //   public name: string;
  //   public color: string;
  //   public price: number;
  //   public showroomPrice: number;

  //   constructor(
  //     name: string,
  //     color: string,
  //     price: number,
  //     showroomPrice: number
  //   ) {
  //     //call the super class constr...
  //     super(name, color, price);
  //     this.name = name;
  //     this.color = color;
  //     this.price = price;
  //     this.showroomPrice = showroomPrice;
  //   }

  //overridden method from parent class:
  override start(): void {
    console.log("BMW start");
  }

  autoParking(): void {
    console.log("BWM auto parking");
  }
}
