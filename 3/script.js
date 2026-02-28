'use strict';

function runMenu() {
  while (true) {
    const rawChoice = prompt(
      [
        'Fundamentals of JavaScript 2',
        'Выберите задание:',
        '1 — сортировка списка натуральных чисел',
        '2 — остатки от деления на 5',
        '3 — медиана (два способа вызова)',
        '4 — проверка правильной скобочной строки (стек)',
        '5 — глубокое копирование объекта',
        '0 — выход'
      ].join('\n')
    );

    if (rawChoice === null || rawChoice.trim() === '0') {
      alert('Работа завершена.');
      break;
    }

    switch (rawChoice.trim()) {
      case '1':
        runTask1();
        break;
      case '2':
        runTask2();
        break;
      case '3':
        runTask3();
        break;
      case '4':
        runTask4();
        break;
      case '5':
        runTask5();
        break;
      default:
        alert('Неизвестный пункт меню.');
    }

    if (!confirm('Хотите выполнить еще одно задание?')) {
      alert('Работа завершена.');
      break;
    }
  }
}

runMenu();
