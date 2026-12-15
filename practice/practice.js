// console.log(Boolean(0)); // false
// console.log(Boolean(" ")); // true
// console.log(Boolean([])); // true
// console.log(Boolean(null)); // false
// console.log(Boolean(NaN)); // false
// console.log(Boolean("false")); // true

// function showStock(stock) {
//   if (stock) {
//     console.log("товар есть");
//   } else {
//     console.log("данные не загружены");
//   }
// }

// showStock(5);          // "товар есть"
// showStock(undefined);  // "данные не загружены"
// showStock(0);          // "данные не загружены"  ← ошибка

/// Нестрогое равенство ==

// "5" == 5; // true  — строка превратилась в число
// 0 == ""; // true  — "" стала 0
// 0 == "0"; // true
// "" == "0"; // false — обе строки, сравниваются как строки
// false == "0"; // true  — оба становятся числом 0
// null == undefined; // true — особое правило
// null == 0; // false — ещё одно особое правило

/////

// console.log("3" + 4); // 34
// console.log("3" - 4); // -1
// console.log("3" * "4"); // 12
// console.log(4 + 5 + "px"); // 9px
// console.log("px" + 4 + 5); // px45
// console.log(Number("")); // 0
// console.log(Number(" 7 ")); // 7
// console.log(Number("7a")); // NaN
// console.log(parseInt("7a")); // 7

////
// console.log(1 == "1"); // true
// console.log(1 === "1"); // false
// console.log(0 == false); // true
// console.log(null == undefined); // false
// console.log(null === undefined); // false
// console.log(NaN === NaN); // false

////////

// let a = 10;
// let b = a;
// console.log("a:" + a, "b:" + b);

// b = 20 + 1;
// console.log("a:" + a, "b:" + b);

//// Сравнение объектов

// const a = { x: 1 };
// const b = { x: 1 };
// const c = a;

// console.log(a === b); // false — два разных объекта с одинаковым содержимым
// console.log(a === c); // true  — одна и та же ссылка

/////// Передача в функцию

// function changeNumber(n) {
//   n = 100;
// }

// function chnageObject(obj) {
//   obj.name = "Esmira";
// }

// let num = 5;
// const user = { name: "Anya" };

// changeNumber(num);
// chnageObject(user);

// console.log(num);
// console.log(user.name);

////// изменить объект и заменить объект

// function replace(obj) {
//   obj = { name: "New" };
// }

// const user = { name: "Anya" };
// replace(user);

// console.log(user.name);

// let list = [1, 2];
// list.push(3); // можно: меняем содержимое объекта
// list = []; // TypeError: нельзя перенаправить const

// console.log(list);

//////

// let x = "Аня";
// let y = x;

// y = "Мария";

// console.log(x); // Anya

// ////

// const arr1 = [1, 2];
// const arr2 = arr1;

// arr2.push(3);
// console.log(arr1); // [ 1, 2, 3 ]

// ////

// console.log([1, 2] === [1, 2]); // false
// console.log(arr1 === arr2); // true

////////

// function update(person) {
//   person.age = 30;
//   person = { name: "Новый", age: 99 };
//   person.age = 50;
// }

// const p = { name: "Аня", age: 20 };

// update(p);
// console.log(p); // {name: "Аня", age: 50}

////

// function update2(person) {
//   person = { name: "Новый", age: 99 };
//   person.age = 50;
//   return person;
// }

// const p = { name: "Аня", age: 20 };
// const result = update2(p);

// console.log(p);
// console.log(result);
// console.log(p === result);

////
// function a() {
//   const obj = { x: 1 };
// }

// function b() {
//   const obj = { x: 1 };
//   return obj;
// }

// const fromB = b();
// console.log(fromB);

// function c() {
//   const obj = { x: 1 };
//   return function () {
//     return obj.x;
//   };
// }
// const fromC = c();
// console.log(fromC());

///// мой пример
// const settings = {
//   mode: "dark",
//   color: "blue",
// };

// const user1 = settings;
// const user2 = settings;

// user2.color = "red";
// console.log(user1.color);

///// Копирование объектов: поверхностное

// const arr = [1, 2, 3];

// const c1 = [...arr];

// const c2 = arr.slice();

// const c3 = Array.from(arr);

// console.log(c1, c2, c3);

// исправление

// const settings = {
//   mode: "dark",
//   color: "blue",
// };

// const user1 = { ...settings };
// const user2 = { ...settings };

// user2.color = "red";
// console.log(user1.color);
// console.log(user2.color);

/////

// const original = {
//   title: "Отчёт",
//   meta: { pages: 10 },
//   authors: ["Аня"],
// };

// const a = { ...original };
// const b = structuredClone(original);

// a.title = "Новый";
// a.meta.pages = 20;
// b.authors.push("Мария");

// console.log(original.title); // Отчёт
// console.log(original.meta.pages); //20
// console.log(original.authors); // "Аня"

// const c = { ...original, title: "Черновик" };

//// Мутация

// function getSortedArr(arr) {
//   return arr.sort(); // sort МУТИРУЕТ исходный массив
// }

// const names = ["Мария", "Аня", "Лейла"];
// const sorted = getSortedArr(names);

// console.log(names);
// console.log(names === sorted);

/////

// const arr = [3, 1, 2];

// arr.map((x) => x * 2); // не мутирует, создает новую копию, поверхтностное копирование

// arr.sort(); // мутирует

// arr.filter((x) => x > 1); // мутирует

// arr.reverse(); // мутирует

// arr.slice(1); // не мутирует, поверхтностное копирование

// arr[0] = 10; // мутирует

// arr.toSorted(); // не мутирует

/////
// а) добавить товар { id: 3, name: "Сыр", qty: 1 }
// б) удалить товар с id 1
// в) увеличить qty у товара с id 2 на 1
// const cart = [
//   { id: 1, name: "Хлеб", qty: 1 },
//   { id: 2, name: "Молоко", qty: 2 },
// ];

// const newCart = [...cart, { id: 3, name: "Сыр", qty: 1 }];

// const deleteCart = newCart.filter((c) => c.id !== 1);

// const updatedQty = cart.map((c) => (c.id === 2 ? { ...c, qty: c.qty + 1 } : c));
// console.log(cart);
// // console.log(newCart);
// // console.log(deleteCart);
// console.log(updatedQty);

////
// const user = { name: "Аня", address: { city: "Баку" } };
// const moved = { ...user, address: { city: "Гянджа" } };
// const renamed = { ...user, name: "Мария" };

// console.log(user.address.city); // Баку
// console.log(user.address === renamed.address); // true
// console.log(user.address === moved.address); // false

///
// function divide(a, b) {
//   if (b === 0) {
//     console.log("на ноль делить нельзя");
//     return;
//   }
//   console.log(a / b);
// }

// divide(6, 0);

//
