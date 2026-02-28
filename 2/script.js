'use strict';

function runMenu() {
  while (true) {
    const rawChoice = prompt(
      'Выберите задание:\n2 — месяц\n3 — n простых чисел\n4 — Counter\n5 — слова через точки\n6 — палиндром\n0 — выход'
    );

    if (rawChoice === null || rawChoice === '0') {
      alert('Работа завершена.');
      break;
    }

    switch (rawChoice) {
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
      case '6':
        runTask6();
        break;
      default:
        alert('Неизвестный пункт меню');
    }

    const shouldContinue = confirm('Хотите выполнить еще одно задание?');
    if (!shouldContinue) {
      alert('Работа завершена.');
      break;
    }
  }
}

runMenu();
