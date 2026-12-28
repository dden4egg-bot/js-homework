const age = Number(prompt("Введіть ваш вік:"));

let category;
if (isNaN(age) || age < 0) {
  category = "Некоректний вік";
} else if (age <= 12) {
  category = "Дитина";
} else if (age <= 18) {
  category = "Підліток";
} else if (age <= 60) {
  category = "Дорослий";
} else {
  category = "Пенсіонер";
}

alert("Ви: " + category);
console.log("Вік: " + age + ", категорія: " + category);
