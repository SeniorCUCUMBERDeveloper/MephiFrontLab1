'use strict';

function runTask5() {
  const raw = prompt('Задание 5. Введите слова, разделенные запятыми:');
  if (raw === null) return;

  alert(normalizeWordsWithDots(raw));
}
