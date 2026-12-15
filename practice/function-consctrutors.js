// Шаг 1: функция, которая собирает объект

// Первая идея: вынести сборку в функцию.

// const deviceMethods = {
//   describe() {
//     return `${this.mark} ${this.price}`;
//   },
// };

// function createDevice(mark, price) {
//   const obj = Object.create(deviceMethods); // прототип с методами
//   obj.mark = mark; // собственные данные
//   obj.price = price; // собственные данные
//   return obj;
// }

// const d1 = createDevice("Samsung", 700);

// Это работает, но каждый раз одни и те же служебные шаги:
// создать объект, привязать прототип, вернуть.
// JS умеет делать их сам, для этого есть new.

// Шаг 2: функция-конструктор

// function Device(mark, price) {
//   this.mark = mark;
//   this.price = price;
// }

// Device.prototype.describe = function () {
//   return `${this.mark} ${this.price}`;
// };

// const d1 = new Device("Apple", 1000);

// console.log(d1.describe());

///////

// function Expense(title, amount) {
//   this.title = title;
//   this.amount = amount;
// }

// Expense.prototype.currency = "AZN";
// Expense.prototype.describe = function () {
//   return `${this.title}: ${this.amount} ${this.currency}`;
// };

// const e1 = new Expense("Кофе", 5);
// const e2 = new Expense("Такси", 12);

// e2.currency = "USD";

// console.log(e1.describe()); // Кофе: 5 USD
// console.log(e2.describe()); // Такси: 12 AZN
// console.log(Object.hasOwn(e1, "describe")); // false
// console.log(Object.hasOwn(e1, "title")); // true
// console.log(e1.describe === e2.describe); // true

// console.log(Object.getPrototypeOf(e1) === Expense.prototype); // true
// console.log(Object.getPrototypeOf(Expense) === Expense.prototype); // false
// console.log(Expense.prototype.constructor === Expense); // true
// console.log(e1 instanceof Expense); // true

/////////

// function myNew(Constructor, ...args) {
//   const obj = Object.create(Constructor.prototype);
//   // Constructor.apply(obj, args);
//   Constructor(...args);

//   return obj;
// }

// const e3 = myNew(Expense, "Обед", 20);
// console.log(e3.describe()); // "Обед: 20 AZN"
// console.log(e3 instanceof Expense); // true

// Object.hasOwn(e3, "title"); // true как мы сами задали когда создавали его через myNew
// Object.hasOwn(e3, "describe"); // нет так как он унаследовал от Expense

//////переписать твои устройства через конструктор. Это закрепление всего урока 3.2 на своём примере.

// function Device(category, mark, price) {
//   this.category = category;
//   this.mark = mark;
//   this.price = price;
// }

// Device.prototype.currency = "AZN";
// Device.prototype.describe = function () {
//   return `${this.category}: ${this.mark} - ${this.price} ${this.currency}`;
// };

// const myPhone = new Device("Phone", "Samsung", 800);
// const myTablet = new Device("Tablet", "Xiaomi", 400);
// myTablet.currency = "USD";

// console.log(myPhone.describe()); // Phone: Samsung - 800 AZN
// console.log(myTablet.describe()); // Tablet: Xiaomi - 400 USD

// console.log(Object.hasOwn(myPhone, "mark")); // true
// console.log(Object.hasOwn(myPhone, "describe")); // false
// console.log(myPhone.describe === myTablet.describe); // true
// console.log(myTablet.currency, Device.prototype.currency); // USD, AZN

// Только собственные свойства на каждом уровне:
// myTablet { category, mark, price, currency } → Device.prototype { currency, describe, constructor} → Object.prototype → null

////////// Урок 3.3. Встроенные прототипы

// const arr = [10, 20];

// console.log(Object.getPrototypeOf(arr) === Array.prototype); // true
// console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true
// console.log(Object.hasOwn(arr, "push")); // false , общий метод. JS берет у Array.prototype
// console.log(Object.hasOwn(arr, "0")); // не поняла
// console.log(arr.hasOwnProperty("length")); // false , общий метод. JS берет у Array.prototype
// console.log(arr.toString()); // 10, 20
// console.log(`Итого: ${{ sum: 30 }}`); // Итого: [Object, Object]

// const title = "такси";
// title.amount = 12;
// console.log(title.amount); // undefined
// console.log(title.toUpperCase()); // ТАКСИ

// const empty = undefined;
// console.log(empty.length); // TypeError: Cannot read properties of undefined

/////

// class Expense {
//   currency = "AZN";

//   constructor(title, amount) {
//     this.title = title;
//     this.amount = amount;
//   }

//   describe() {
//     return `${this.title}: ${this.amount} ${this.currency}`;
//   }

//   getLabel = () => `${this.title}`;
// }

// const e1 = new Expense("Кофе", 5);
// const e2 = new Expense("Такси", 12);

// console.log(typeof Expense); // Object

// console.log(e1.describe()); // Кофе: 5 AZN
// console.log(Object.hasOwn(e1, "currency")); // true
// console.log(Object.hasOwn(e1, "describe")); // false
// console.log(Object.hasOwn(e1, "getLabel")); // true

// console.log(e1.describe === e2.describe); // true
// console.log(e1.getLabel === e2.getLabel); // false
// console.log(Object.getPrototypeOf(e1) === Expense.prototype); // false

// const d = e1.describe;
// const g = e1.getLabel;

// console.log(g()); // undefined
// console.log(d()); // Кофе

// class Device {
//   currency = "AZN";
//   constructor(category, mark, price) {
//     this.category = category;
//     this.mark = mark;
//     this.price = price;
//   }

//   describe() {
//     return `${this.category}: ${this.mark} - ${this.price} ${this.currency}`;
//   }

//   // toString() {
//   //   return this.describe(); // та же строка, что у describe
//   // }
// }

// const myPhone = new Device("Phone", "Samsung", 800);
// const myTablet = new Device("Tablet", "Xiaomi", 400);

// console.log(myPhone.describe()); // Phone: Samsung - 800 AZN
// console.log(`Устройство: ${myPhone}`); // Устройство: Phone: Samsung - 800 AZN
// console.log(`Устройство: ${myTablet}`); // Устройство: Tablet: Xiaomi - 400 AZN

//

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

const myPhone = new Device("Samsung", 800);
console.log(`Устройство: ${myPhone}`);
//           ||
//           || - одно и то же
//           \/
console.log(`Устройство: ${myPhone.toString()}`);
