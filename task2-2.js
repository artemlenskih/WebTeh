let word = "кино";
let words = [
  "Пойдем гулять в парк?",
  "Кажется, дождь собирается. Лучше пойдем в кино!",
  "Давай, сегодня как раз вышел новый фильм.",
  "Встречаемся через час у кинотеатра.",
];
for (let i = 0; i < words.length; i++) {
  if (i % 2 == 0) {
    console.log("Друг: ", words[i]);
  } else {
    console.log("Вы: ", words[i]);
  }
}
for (let i = 0; i < words.length; i++) {
  if (words[i].includes(word)) {
    console.log(words[i]);
  }
}
