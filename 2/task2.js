'use strict';

function runTask2() {
  const raw = prompt('Задание 2. Введите номер месяца (1-12):');
  if (raw === null) return;

  const monthNumber = Number(raw);
  alert(getMonthName(monthNumber));
}
