'use strict';

function runTask2() {
  const numbers = askForNaturalNumberList(
    'Задание 2. Введите массив натуральных чисел через пробел, запятую или ;'
  );
  if (numbers === null) return;

  const result = remaindersByFive(numbers);
  alert(`Остатки от деления на 5: ${result.join(' ')}`);
}
