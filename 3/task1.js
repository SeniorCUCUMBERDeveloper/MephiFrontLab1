'use strict';

function runTask1() {
  const numbers = askForNaturalNumberList(
    'Задание 1. Введите натуральные числа через пробел, запятую или ;'
  );
  if (numbers === null) return;

  const sorted = sortNaturalNumbersAscending(numbers);
  alert(`Отсортированный список: ${sorted.join(' ')}`);
}
