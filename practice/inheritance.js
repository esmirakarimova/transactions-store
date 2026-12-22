// // class Transaction {
// //   currency = "AZN";

// //   constructor(title, amount) {
// //     this.title = title;
// //     this.amount = amount;
// //   }

// //   describe() {
// //     return `${this.title}: ${this.amount} ${this.currency}`;
// //   }
// // }

// // class Income extends Transaction {}

// // const salary = new Income("Зарплата", 2000);

// /////////super. Если своего конструктора нет JS подставляет его сам:

// // constructor(...args) {
// //   super(...args); // передаёт все аргументы родителю.
// // }

// ////////// Если нужны свои данные

// // class Expense extends Transaction {
// //   constructor(title, amount, category) {
// //     super(title, amount); // 1. родитель: title, amount, currency
// //     this.category = category; // 2. потом своё
// //   }
// // }

// // ////// Если в дочернем классе есть метод с тем же именем, он затеняет родительский:
// // class Expense extends Transaction {
// //   // constructor как выше

// //   describe() {
// //     return `Расход: ${this.title}`;
// //   }
// // }

// // //////Часто нужно не переписать метод родителя целиком, а добавить к нему своё:

// // class Expense extends Transaction {
// //   constructor(title, amount, category) {
// //     super(title, amount); // 1. родитель: title, amount, currency
// //     this.category = category; // 2. потом своё
// //   }

// //   describe() {
// //     const base = super.describe(); // версия родителя: "Кофе: 5 AZN"
// //     return `-${base} [${this.category}]`;
// //   }
// // }

// // new Expense("Кофе", 5, "еда").describe(); // "-Кофе: 5 AZN [еда]"

// ////////Задание 1

// class Transaction {
//   currency = "AZN";

//   constructor(title, amount) {
//     this.title = title;
//     this.amount = amount;
//   }

//   sign() {
//     return "+";
//   }

//   describe() {
//     return `${this.sign}${this.amount} ${this.currency} (${this.title})`;
//   }
// }

// class Expense extends Transaction {
//   constructor(title, amount, category) {
//     super(title, amount);
//     this.category = category;
//   }

//   sign() {
//     return "-";
//   }
// }

// class Income extends Transaction {}

// const coffee = new Expense("Коффе", 5, "еда");
// const salary = new Income("Зарплата", 2000);

// //1)
// console.log(coffee.describe()); // - Коффе 5 (еда)
// console.log(salary.describe()); // + Зарплата, 2000

// console.log(Object.hasOwn(coffee, "currency")); // false
// console.log(Object.hasOwn(coffee, "category")); // true
// console.log(Object.hasOwn(coffee, "describe")); // false
// console.log(Object.hasOwn(Expense.prototype, "sign")); // true
// console.log(Object.getPrototypeOf(Expense.prototype) === Transaction.prototype); // false
// console.log(coffee instanceof Transaction); // true
// console.log(salary instanceof Expense); // false

//2)
// coffee { title, amount, currency, category }
//   → Expense.prototype { constructor, sign }
//   → Transaction.prototype { constructor, sign, describe }
//   → Object.prototype
//   → null

//3
// class Expense extends Transaction {
//   constructor(title, amount, category) {
//     this.category = category;
//     super(title, amount); // super должен идти до this так как this еще не определен
//   }
// }

// coffee {category} -> Expense.prototype{constructor, sign} -> Transaction.prototype{constructor, sign, describe} -> Object.prototype -> null

class Device {
  constructor(mark, price) {
    this.mark = mark;
    this.price = price;
  }
  describe() {
    return `${this.mark} - ${this.price}`;
  }
  toString() {
    return this.describe();
  }
}

class Phone extends Device {
  constructor(mark, price, simCount) {
    super(mark, price);
    this.simCount = simCount;
  }
  describe() {
    const base = super.describe();
    return `${base}, SIM: ${this.simCount}`;
  }
}

const tablet = new Device("Samsung", 500);
const myPhone = new Phone("Apple", 1000, 1);

console.log(tablet.describe());
console.log(myPhone.describe());

console.log(`${tablet}`); // Samsung 500
console.log(tablet.toString()); // Apple - 1000, SIM: 1
