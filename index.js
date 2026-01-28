

class ShoppingCartBad {
  constructor() {
    this.items = [];
    this.total = 0;
  }

  add(item, price, qty) {
    this.items.push({ item, price, qty });
    this.total += price * qty;
  }

  checkout(discountType) {
    let discount = 0;

    if (discountType === "PERCENT10") {
      discount = this.total * 0.1;
    } else if (discountType === "FLAT5") {
      discount = 5;
    }

    let finalTotal = this.total - discount;
    console.log("Total:", this.total);
    console.log("Discount:", discount);
    console.log("Final:", finalTotal);

    return finalTotal;
  }
}


/*
   ITERATION 1 – BASIC REFACTORING
   Techniques:
   - Extract methods
   - Improve naming
   - Reduce duplication
*/

class ShoppingCartV1 {
  constructor() {
    this.items = [];
  }

  addItem(name, price, quantity) {
    this.items.push({ name, price, quantity });
  }

  calculateTotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  checkout(discountType) {
    const total = this.calculateTotal();
    const discount = this.calculateDiscount(discountType, total);
    const finalTotal = total - discount;

    this.printReceipt(total, discount, finalTotal);
    return finalTotal;
  }

  calculateDiscount(type, total) {
    if (type === "PERCENT10") return total * 0.1;
    if (type === "FLAT5") return 5;
    return 0;
  }

  printReceipt(total, discount, finalTotal) {
    console.log("Total:", total);
    console.log("Discount:", discount);
    console.log("Final:", finalTotal);
  }
}


class DiscountStrategy {
  calculate(total) {
    throw new Error("calculate() must be implemented");
  }
}

class NoDiscount extends DiscountStrategy {
  calculate(total) {
    return 0;
  }
}

class PercentageDiscount extends DiscountStrategy {
  constructor(percent) {
    super();
    this.percent = percent;
  }

  calculate(total) {
    return total * this.percent;
  }
}

class FlatDiscount extends DiscountStrategy {
  constructor(amount) {
    super();
    this.amount = amount;
  }

  calculate() {
    return this.amount;
  }
}

class ShoppingCartV2 {
  constructor(discountStrategy = new NoDiscount()) {
    this.items = [];
    this.discountStrategy = discountStrategy;
  }

  addItem(product) {
    this.items.push(product);
  }

  calculateTotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }

  checkout() {
    const total = this.calculateTotal();
    const discount = this.discountStrategy.calculate(total);
    const finalTotal = total - discount;

    console.log("Total:", total);
    console.log("Discount:", discount);
    console.log("Final:", finalTotal);

    return finalTotal;
  }
}



class Product {
  constructor(builder) {
    this.name = builder.name;
    this.price = builder.price;
    this.quantity = builder.quantity;
    this.category = builder.category;
  }
}

class ProductBuilder {
  setName(name) {
    this.name = name;
    return this;
  }

  setPrice(price) {
    this.price = price;
    return this;
  }

  setQuantity(quantity) {
    this.quantity = quantity;
    return this;
  }

  setCategory(category) {
    this.category = category;
    return this;
  }

  build() {
    return new Product(this);
  }
}


class PriceObserver {
  update(product) {
    throw new Error("update() must be implemented");
  }
}

class UserNotifier extends PriceObserver {
  constructor(userName) {
    super();
    this.userName = userName;
  }

  update(product) {
    console.log(
      `Hey ${this.userName}, price dropped for ${product.name}! New price: ${product.price}`
    );
  }
}

class PriceTracker {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  notify(product) {
    this.observers.forEach((observer) => observer.update(product));
  }
}


const discountStrategy = new PercentageDiscount(0.1);
const cart = new ShoppingCartV2(discountStrategy);

// Build products
const laptop = new ProductBuilder()
  .setName("Laptop")
  .setPrice(1000)
  .setQuantity(1)
  .setCategory("Electronics")
  .build();

const mouse = new ProductBuilder()
  .setName("Mouse")
  .setPrice(50)
  .setQuantity(2)
  .setCategory("Accessories")
  .build();

// Observer setup
const tracker = new PriceTracker();
tracker.subscribe(new UserNotifier("John"));
tracker.subscribe(new UserNotifier("Alice"));

// Add items
cart.addItem(laptop);
cart.addItem(mouse);

// Checkout
cart.checkout();

// Price drop simulation
laptop.price = 900;
tracker.notify(laptop);

