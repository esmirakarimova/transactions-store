"Strict mode";

// const transaction1 = {
//   id: nextId(),
//   amount: 5,
//   category: "food",
//   describe() {}, // ф-ия
// };

// const transaction2 = {
//   id: nextId(),
//   amount: 9,
//   category: "food",
//   describe() {}, // повтор
// };
// const transaction3 = {
//   id: nextId(),
//   amount: 6,
//   category: "food",
//   describe() {}, // повтор
// };
// Хочется хранить describe() {} в одном общем месте, чтобы каждая запись могла им пользоваться, как будто он её собственный.
// Прототипы решают именно эту задачу.

// const animal = {
//   eats: true,
//   name: "Banny",
//   walk() {
//     console.log(this.name + " идет");
//   },
// };

// const rabbit = Object.create(animal); // создали новый пустой объект. Его [[Prototype]] = animal
// // rabbit.name = "Кролик";

// console.log(rabbit.eats); // true: в rabbit нет, нашли в animal
// rabbit.walk(); // "Кролик идёт"

//////////////////////

// const base = { tags: ["игры"] };

/// Объект хранится в переменной не целиком, в ней лежит ссылка на него. Если две переменные указывают на один объект, изменение через одну видно через другую.
// const a = Object.create(base);
// const b = Object.create(base);

// a.tags.push("еда"); // mutation
// console.log(b.tags); // ['еда'] 😱

//////////////////////

const base = {
  type: "запись",
  describe() {
    return `${this.type}: ${this.amount}`;
  },
};

const a = Object.create(base);
a.amount = 500;

const b = Object.create(base);
b.amount = 200;
b.type = "расход";
b.tags = ["games"];
b.tags.push("books");

a.tags = ["food"];
a.tags.push("еда");

// const fn = a.describe; // забирает только значение, то есть функцию. Информация «откуда взято» исчезает.
const fn = a.describe.bind(a);
// console.log(fn()); // undefined, this потерян

// console.log(a.tags);
// console.log(b.tags);
// console.log(base.tags);

// console.log(a.describe()); // запись: 500
// console.log(b.describe()); // расход: 200

// console.log(base.type); // запись

// console.log(b.tags); // ["еда"]

// console.log(Object.hasOwn(a, "tags")); // false
// console.log("describe" in a); // true
// console.log(Object.keys(b)); // ["amount", "type"]
// console.log(Object.getPrototypeOf(a) === base); // true

// ////

// const device = {
//   category: "Phone",
//   mark: "Samsung",
//   currency: "AZN",
//   describe() {
//     return `${this.category}: ${this.mark} - ${this.price} ${this.currency} `;
//   },
// };

// const device1 = Object.create(device);
// device1.category = "Tablet";

// console.log(device1.describe()); //  Tablet: Samsung - undefined AZN

// const device2 = Object.create(device1);
// device2.mark = "Apple";
// device2.price = 1000;

// console.log(device2.describe()); // Tablet: Apple - 1000 AZN

// console.log(Object.hasOwn(device2, "describe")); // false
// console.log("describe" in device2); // true
// console.log(Object.getPrototypeOf(device2) === device1); // true
// console.log(device2.category, device.category); // "Tablet", "Phone"
