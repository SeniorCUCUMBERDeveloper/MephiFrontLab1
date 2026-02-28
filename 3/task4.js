'use strict';

function runTask4() {
  while (true) {
    const raw = prompt(
      'Задание 4. Введите строку только из скобок "(" и ")", например (())()()'
    );
    if (raw === null) return;

    if (raw.length === 0) {
      alert('Строка не должна быть пустой.');
      continue;
    }

    const result = isValidBracketSequence(raw) ? 'Правильная' : 'Неправильная';
    alert(result);
    return;
  }
}
