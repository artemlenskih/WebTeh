let bonusBalance = 1000;
let cnt_by = 0;
let cnt_lose = 0;
for (let day = 0; day < 7; day++) {
  if (day % 2 != 0) {
    cnt_by += 50;
  }
  cnt_lose -= 3;
}
console.log("Баланс через 7 дней ", bonusBalance + cnt_by + cnt_lose);
