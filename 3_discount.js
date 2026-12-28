const sum = Number(prompt("Введіть суму покупки:"));

let discount = 0;
if (sum >= 200 && sum < 300) {
  discount = 3;
} else if (sum >= 300 && sum < 500) {
  discount = 5;
} else if (sum >= 500) {
  discount = 7;
}

const total = (sum * (100 - discount)) / 100;

alert("Сума: " + sum + "\nЗнижка: " + discount + "%\nДо сплати: " + total.toFixed(2));
console.log("Сума: " + sum + ", знижка: " + discount + "%, до сплати: " + total.toFixed(2));
