'use strict';

function median(...numbers) {
  if (numbers.length === 0) {
    return null;
  }

  const sorted = [...numbers].sort((a, b) => a - b);
  const middleIndex = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 1) {
    return sorted[middleIndex];
  }

  return (sorted[middleIndex - 1] + sorted[middleIndex]) / 2;
}

function askForTask3Method() {
  while (true) {
    const rawMethodChoice = prompt(
      [
        'Задание 3. Выберите способ вызова median:',
        '1 — классический вызов (по одному аргументу)',
        '2 — вызов через распаковку массива'
      ].join('\n')
    );

    if (rawMethodChoice === null) {
      return null;
    }

    const methodChoice = rawMethodChoice.trim();
    if (methodChoice === '1' || methodChoice === '2') {
      return methodChoice;
    }

    alert('Некорректный выбор способа вызова. Введите 1 или 2.');
  }
}

function askForTask3ClassicNumbers() {
  const numbers = [];

  for (let index = 1; index <= 5; index += 1) {
    const value = askForNumber(`Задание 3. Классический вызов: введите число #${index}`);
    if (value === null) {
      return null;
    }

    numbers.push(value);
  }

  return numbers;
}

function askForTask3SpreadNumbers() {
  return askForNumberList(
    'Задание 3. Вызов через распаковку: введите числа массива через пробел, запятую или ;'
  );
}

function runTask3() {
  const methodChoice = askForTask3Method();
  if (methodChoice === null) {
    return;
  }

  if (methodChoice === '1') {
    const numbersForClassicCall = askForTask3ClassicNumbers();
    if (numbersForClassicCall === null) {
      return;
    }

    const directCallResult = median(...numbersForClassicCall);
    alert(
      `Задание 3. Медиана (классический вызов median(${numbersForClassicCall.join(', ')})): ${directCallResult}`
    );
    return;
  }

  const preparedArray = askForTask3SpreadNumbers();
  if (preparedArray === null) {
    return;
  }

  const spreadCallResult = median(...preparedArray);
  alert(
    `Задание 3. Медиана (вызов с распаковкой массива [${preparedArray.join(', ')}]): ${spreadCallResult}`
  );
}
