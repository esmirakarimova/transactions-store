"use strict";

class IdGenerator {
  counter = 1;
  nextId() {
    return this.counter++;
  }
}

function createStore() {
  const transactions = [];
  const ids = new IdGenerator();
  console.log(nextId);
  return {
    add(amount, category) {
      const transaction = {
        id: ids.nextId(),
        amount: amount,
        category: category,
      };
      transactions.push(transaction);
    },

    remove(id) {
      const index = transactions.findIndex((t) => t.id === id);
      if (index !== -1) transactions.splice(index, 1);
    },
    getAll() {
      return transactions.map((t) => ({ ...t }));
    },
    getTotal() {
      return transactions.reduce((acc, x) => acc + x.amount, 0);
    },
  };
}

function byCategory(category = "") {
  const target = category.trim().toLowerCase();
  if (target === "") {
    return () => true;
  }
  return function (t) {
    return t.category.toLowerCase() === target;
  };
}

function minAmount(min = "") {
  if (min === "") {
    return () => true;
  }
  const limit = Number(min);

  return function (t) {
    return t.amount >= limit;
  };
}

// Нужно сделать class IdGenerator со счётчиком и методом next(),
// который возвращает очередной id, и подключить его в createStore вместо createIdGenerator.

function createIdGenerator() {
  let idCounter = 1;
  return function () {
    return idCounter++;
  };
}

class App {
  store = createStore();

  render = () => {
    const list = document.querySelector("#list");
    list.innerHTML = "";

    const filterInput = document.querySelector("#filter");
    const minAmountInput = document.querySelector("#min");
    const filterText = filterInput.value;
    const minAmountText = minAmountInput.value;
    const total = document.querySelector("#total");
    const count = document.querySelector("#count");

    const transactions = this.store.getAll();

    const filteredTransactions = transactions
      .filter(byCategory(filterText))
      .filter(minAmount(minAmountText));

    const visibleTotal = filteredTransactions.reduce(
      // 3. посчитать сумму показанных
      (acc, x) => acc + x.amount,
      0,
    );
    const visibleCount = filteredTransactions.length;

    filteredTransactions.forEach((t) => {
      const li = document.createElement("li");

      const deleteButton = document.createElement("button");

      deleteButton.textContent = "Удалить";
      deleteButton.addEventListener("click", () => {
        this.store.remove(t.id);
        this.render();
      });
      li.textContent = `${t.category}: ${t.amount}`;
      list.append(li);
      li.append(deleteButton);
    });

    total.textContent = visibleTotal;
    count.textContent = visibleCount;
  };
  handleAdd = () => {
    const categoryInput = document.querySelector("#category");
    const amountInput = document.querySelector("#amount");
    const error = document.querySelector("#error");

    const category = categoryInput.value.trim();
    const amount = Number(amountInput.value);

    if (!(Number.isFinite(amount) && amount > 0)) {
      error.textContent = "Введите сумму больше нуля!";
      return;
    }
    if (category === "") {
      error.textContent = "Укажите категорию";
      return;
    }

    error.textContent = "";
    this.store.add(amount, category);
    this.render();

    categoryInput.value = "";
    amountInput.value = "";
  };
  init() {
    const button = document.querySelector("#add-btn");
    button.addEventListener("click", this.handleAdd);

    const filterInput = document.querySelector("#filter");
    filterInput.addEventListener("input", this.render);

    const minInput = document.querySelector("#min");
    minInput.addEventListener("input", this.render);
  }
}

const app = new App();
app.store.add(500, "еда");
app.store.add(1200, "транспорт");
app.store.add(200, "игра");

app.render();

app.init();

console.log(Object.hasOwn(app, "render")); // true
console.log(Object.hasOwn(app, "init")); // false
console.log(Object.hasOwn(App.prototype, "init")); // true
