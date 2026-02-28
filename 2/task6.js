'use strict';

function runTask6() {
  const raw = prompt('Задание 6. Введите строку для проверки на палиндром:');
  if (raw === null) return;

  alert(isPalindrome(raw) ? 'Да' : 'Нет');
}
