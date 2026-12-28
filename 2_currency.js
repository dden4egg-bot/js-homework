const amountUSD = Number(prompt("Введіть суму в USD:"));
const currency = prompt("Виберіть валюту: EUR, UAH або AZN").toUpperCase();

const rates = {
  EUR: 0.92,
  UAH: 41.5,
  AZN: 1.70
};

if (isNaN(amountUSD) || amountUSD <= 0) {
  alert("Некоректна сума");
} else if (!rates[currency]) {
  alert("Невідома валюта. Доступно: EUR, UAH, AZN");
} else {
  const result = (amountUSD * rates[currency]).toFixed(2);
  alert(amountUSD + " USD = " + result + " " + currency);
  console.log(amountUSD + " USD = " + result + " " + currency);
}
