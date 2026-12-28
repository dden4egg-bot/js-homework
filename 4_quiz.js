const questions = [
  {
    q: "Яка столиця України?",
    options: ["Львів", "Київ", "Одеса"],
    correct: 2
  },
  {
    q: "Скільки буде 2 + 2 * 2?",
    options: ["6", "8", "4"],
    correct: 1
  },
  {
    q: "Яка мова програмування використовується в браузері?",
    options: ["Python", "JavaScript", "C++"],
    correct: 2
  }
];

let score = 0;

questions.forEach((item, index) => {
  const text = (index + 1) + ". " + item.q + "\n1) " + item.options[0] + "\n2) " + item.options[1] + "\n3) " + item.options[2] + "\nВведіть номер відповіді:";
  const answer = Number(prompt(text));
  if (answer === item.correct) {
    score += 2;
  }
});

alert("Ви набрали " + score + " балів із " + (questions.length * 2));
console.log("Результат: " + score + " балів");
