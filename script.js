"use strict";

function createStore() {
  const transactions = [];
  const nextId = createIdGenerator();

  return {
    add(amount, category) {
      const transaction = {
        id: nextId(),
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

function createIdGenerator() {
  let idCounter = 1;
  return function () {
    return idCounter++;
  };
}

const app = {
  store: createStore(),
  render() {
    const list = document.querySelector("#list");
    list.innerHTML = "";

    const filterInput = document.querySelector("#filter");
    const minAmountInput = document.querySelector("#min");
    const filterText = filterInput.value;
    const minAmountText = minAmountInput.value;
    const total = document.querySelector("#total");
    const count = document.querySelector("#count");

    const transactions = this.store.getAll(); // 1. взять все записи и текст фильтра

    const filteredTransactions = transactions
      .filter(byCategory(filterText))
      .filter(minAmount(minAmountText));
    // 2. оставить только подходящие записи

    const visibleTotal = filteredTransactions.reduce(
      // 3. посчитать сумму показанных
      (acc, x) => acc + x.amount,
      0,
    );
    const visibleCount = filteredTransactions.length;

    filteredTransactions.forEach((t) => {
      const li = document.createElement("li");

      // Кнопка «Удалить» внутри render:
      // там стрелка () => { this.store.remove(t.id); this.render(); }.
      // Нужно ли её менять? Откуда она берёт this?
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
  },

  handleAdd() {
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
  },
  init() {
    const button = document.querySelector("#add-btn");
    const boundAdd = this.handleAdd.bind(this);
    button.addEventListener("click", boundAdd);
    // OR button.addEventListener("click", () => this.handleAdd());

    const filterInput = document.querySelector("#filter");
    const boundRender = this.render.bind(this);
    filterInput.addEventListener("input", boundRender);
    // OR filterInput.addEventListener("input",  () => this.render());

    const minInput = document.querySelector("#min");
    minInput.addEventListener("input", boundRender);
  },
};

// временные тестовые данные, потом удалим
app.store.add(500, "еда");
app.store.add(1200, "транспорт");
app.store.add(200, "игра");

app.render();

app.init();
