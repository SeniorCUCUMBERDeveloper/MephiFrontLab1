'use strict';

function runTask3() {
  const raw = prompt('Задание 3. Введите натуральное число n:');
  if (raw === null) return;

  const n = Number(raw);
  if (!Number.isInteger(n) || n <= 0) {
    alert('Некорректное значение n');
    return;
  }

  alert(getFirstNPrimes(n).join(' '));
}
