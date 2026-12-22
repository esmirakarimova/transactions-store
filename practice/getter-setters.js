"use strict";

// class Wallet {
//   static currency = "AZN";
//   #balance = 0;

//   get balance() {
//     return `${this.#balance} ${Wallet.currency}`;
//   }

//   deposite(amount) {
//     if (amount < 0) return;
//     this.#balance += amount;
//   }
// }

// const w = new Wallet();

// w.deposite(100); // 100
// w.deposite(-50); // 50

// console.log(w.balance); // 100 AZN
// // deposit(-50) ничего не вычитает: условие -50 <= 0 истинно, и return завершает метод раньше, чем дойдёт до +=.
// // Это проверка: внести отрицательную сумму нельзя. Баланс остаётся 100.

// console.log(w.currency); // undefined
// console.log(Wallet.currency); // AZN
// console.log(Object.hasOwn(w, "balance")); // false
// console.log(Object.keys(w)); // []

// // Object.keys показывает только собственные открытые свойства объекта. Разберём, что есть у w:

// // #balance: лежит в объекте, но приватное, в Object.keys его не видно;
// // deposit: метод, лежит в Wallet.prototype, не в объекте;
// // balance: геттер, тоже в Wallet.prototype;
// // currency: static, лежит в самом классе.

// // В самом объекте открытых свойств нет, поэтому массив пустой: [].

// w.balance = 1000;

// // w.balance = 1000 → TypeError (у тебя «прибавит 1000»)

// // У balance есть только get, сеттера нет. Принять значение некому, а в файле стоит "use strict", поэтому JS бросает ошибку:

// //// Приватные поля
// class Device {
//   #price;
//   constructor(mark, price) {
//     this.mark = mark;
//     this.price = price;
//   }
//   get price() {
//     return this.#price;
//   }
//   set price(value) {
//     if (value <= 0) throw new Error("Неверные данные");
//     this.#price = value;
//   }
//   describe() {
//     return `${this.mark} - ${this.#price}`;
//   }
//   toString() {
//     return this.describe();
//   }
//   static compare(a, b) {
//     return a.price - b.price;
//   }
// }

// const a = new Device("Samsung", 800);
// const b = new Device("Apple", 500);

// console.log(Device.compare(a, b)); // прогноз?

///// Задача 1. Только геттер: вычисляемое свойство (Computed getter)

// Вопрос: почему area не нужно хранить в поле?
// class Rectangle {
//   constructor(width, height) {
//     this.width = width;
//     this.height = height;
//   }

//   get area() {
//     return this.width * this.height;
//   }

//   get perimeter() {
//     return 2 * (this.width + this.height);
//   }
// }

// const r = new Rectangle(4, 5);

// console.log(r.area);
// console.log(r.perimeter);
// r.width = 10;
// console.log(r.area);

////// Задача 2. Геттер из нескольких полей

// class User {
//   constructor(firstName, lastName) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//   }

//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }
// }

// const u = new User("Esmira", "Safarli");

// console.log(u.fullName);
// u.fullName = "Test"; // TypeError: Cannot set property fullName of #<User> which has only a getter

//// Задача 3. Сеттер с проверкой (Validation)

// class Product {
//   #price;
//   constructor(name, price) {
//     this.name = name;
//     this.price = price;
//   }

//   get price() {
//     return this.#price;
//   }

//   set price(value) {
//     if (!Number.isFinite(value) || value <= 0)
//       throw new Error("Неверные данные");
//     this.#price = value;
//   }
// }

// const p = new Product("Кофе", 5);
// console.log(p.price); // 5
// p.price = 7;
// console.log(p.price); // 7
// p.price = -1; // Error
// p.price = "10"; // Error
// new Product("Чай", 0); // Error прямо при создании

//Задача 4. Сеттер, который приводит в порядок (Normalization)

// class Category {
//   #name;
//   constructor(name) {
//     this.name = name;
//   }
//   get name() {
//     return this.#name;
//   }
//   set name(categoryName) {
//     if (categoryName.trim(" ") === "") throw new Error();
//     this.#name = categoryName.trim(" ").toLowerCase();
//   }
// }

// const c = new Category(" Food ");
// console.log(c.name);
// c.name = "ТРАНСПОРТ ";
// console.log(c.name); // "транспорт"
// c.name = "   "; // Error

////// Задача 5. Геттер и сеттер, связанные через одно поле

// class Temperature {
//   #celsius;
//   constructor(celsius) {
//     this.celsius = celsius;
//   }
//   get celsius() {
//     return this.#celsius;
//   }
//   get fahrenheit() {
//     return (this.#celsius * 9) / 5 + 32;
//   }
//   set celsius(value) {
//     if (value < -273.15) throw new Error("Температура ниже -273.15");
//     this.#celsius = value;
//   }
//   set fahrenheit(value) {
//     console.log(this.celsius);
//     this.celsius = ((value - 32) * 5) / 9;
//   }
// }

// const t = new Temperature(0);
// console.log(t.fahrenheit); // 32

/// Задача 6. Только для чтения: менять можно лишь через методы

// class Account {
//   #balance = 0;
//   constructor(balance) {
//     this.balance = balance;
//   }
//   get balance() {
//     return this.#balance;
//   }
//   deposit(amount) {
//     if (amount < 0) throw new Error("Amount is less than 0");
//     this.#balance += amount;
//   }
//   withdraw(amount) {
//     if (amount < 0 || amount > this.#balance) throw new Error();
//     this.#balance -= amount;
//   }
// }

// const acc = new Account();
// acc.deposit(100);
// acc.withdraw(30);
// console.log(acc.balance); // 70
// acc.balance = 1000; // Type Error
// acc.withdraw(500); // Error

///// Задача 7. Найди ошибки (Debugging)

// class A {
//   #name;
//   get name() {
//     return this.name; // должно быть this.#name
//   }
//   set name(v) {
//     this.#name = v;
//   }
// }

// class B {
//   #age;
//   get age() {
//     this.#age; // нет return
//   }
//   set age(v) {
//     this.#age = v;
//   }
// }

// class C {
//   // не знаю выглядит так что нет ошибки
//   #count = 0;
//   get count() {
//     return this.#count;
//   }
//   set count(v) {
//     this.#count += v; // Присваивание должно заменять значение, а += прибавляет.
//     this.#count = v; // праивльное решение
//   }
// }

// class D {
//   #price;
//   get price() {
//     return this.#price;
//   }
//   set(v) {
//     if (v <= 0) throw new Error("Цена должна быть больше нуля");
//     // отсутсвует запись
//   }
// }

// class E {
//   #title;
//   constructor(title) {
//     this.#title = title; // this.title через setter
//   }

//   get title() {
//     return this.#title;
//   }
//   set title(v) {
//     if (v.trim() === "") throw new Error("Пустое название");
//     this.#title = v;
//   }
// }

/////////// Задача 8. Как понять что выбрать обычное поле, геттер, пара геттер + сеттер или метод, и почему.

// Для каждого пункта ответь: обычное поле, геттер, пара геттер + сеттер или метод, и одной фразой почему.

// 1. Название устройства, любое, проверять не нужно.
// 2. Цена со скидкой, считается из price и discount.
// 3. Email пользователя, который должен содержать @.
// 4. Увеличить счётчик лайков на 1.
// 5. Количество символов в описании.
// 6. Возраст, только целое число от 0 до 150.

/// 1 Название устройства, любое, проверять не нужно.

// Все три ответа «нет», значит, обычное поле:

// class Device {
//   constructor(name) {
//     this.name = name;
//   }
// }

/// 2 Цена со скидкой, считается из price и discount.
//вычисляется из price и discount.По алгоритму на первом «да» останавливаемся, ответ: геттер. Дальше идти не нужно.

// class Device {
//   constructor(price, discount) {
//     this.price = price;
//     this.discount = discount;
//   }
//   get discountPrice() {
//     return this.price - this.discount;
//   }
// }
// const d = new Device(1000, 200);
// console.log(d.discountPrice); // 800, без скобок, как обычное свойство

// d.price = 1500;
// console.log(d.discountPrice); // 1300, пересчиталось само

/// 3. Email пользователя, который должен содержать @.

// #поле + геттер + сеттер.

// class User {
//   #email;
//   constructor(email) {
//     this.email = email;
//   }

//   get email() {
//     return this.#email;
//   }
//   set email(value) {
//     if (!value.includes("@")) {
//       throw new Error("Email должен содержать @");
//     }
//     this.#email = value;
//   }
// }

// const u = new User("kaguya@mail.com");
// console.log(u.email); // "kaguya@mail.com"
// u.email = "без собачки"; // Error: Email должен содержать @
// new User("плохой"); // Error прямо при создании

// 4. Увеличить счётчик лайков на 1.
//Метод

// class Post {
//   #likes = 0;

//   get likes() {
//     return this.#likes;
//   }
//   like() {
//     this.#likes++;
//   }
// }
// const p = new Post();
// console.log(p.likes);
// p.like();
// console.log(p.likes);

// 5. Количество символов в описании.
// class Post {
//   constructor(description) {
//     this.description = description;
//   }
//   get descriptionLength() {
//     return this.description.length;
//   }
// }

// const p = new Post("dfdhhfb fndjfbhdbvhjf jfdbfhdbhd");
// console.log(p.descriptionLength);

/// 6. Возраст, только целое число от 0 до 150.

// class Person {
//   #age;
//   constructor(age) {
//     this.age = age;
//   }
//   get age() {
//     return this.#age;
//   }
//   set age(value) {
//     if (!Number.isInteger(value) || value > 150 || value < 0) {
//       throw new Error("неверное значение");
//     }
//     this.#age = value;
//   }
// }
// const p = new Person(25);
// console.log(p.age); // 25
// p.age = "25"; // Error
// console.log(p.age); //Error
