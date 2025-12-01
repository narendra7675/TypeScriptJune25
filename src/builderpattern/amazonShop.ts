export class Shop {
  private constructor() {}

  login(): Shop {
    console.log("login to app");
    return this;
  }
  search(): Shop {
    console.log("search the product");
    return this;
  }
  addToCart(): Shop {
    console.log("add to cart for this product");
    return this;
  }
  payment(): Shop {
    console.log("making the payment using cc");
    return this;
  }
  logout(): Shop {
    console.log("logout");
    return this;
  }
  static builder(): Shop {
    return new Shop();
  }
  build(): void {
    console.log("email is sent...shopping is done!");
  }
}

//method chaining: fluent way of calling the method: builder pattern.
//Use case1:
Shop.builder().login().search().payment().logout().build();

//Use Case2:
Shop.builder().login().search().logout().build();

//use case3:
Shop.builder().login().logout().build();
