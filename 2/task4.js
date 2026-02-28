'use strict';

const Counter = {
  count: 0,
  add(value) {
    this.count += value;
    return this.count;
  },
  sub(value) {
    this.count -= value;
    return this.count;
  }
};

function runTask4() {
  const currentRaw = prompt(
    'Задание 4. Введите текущее значение count (если пусто — 0):',
    String(Counter.count)
  );
  if (currentRaw === null) return;

  const parsedCount = currentRaw.trim() === '' ? 0 : Number(currentRaw);
  if (!Number.isFinite(parsedCount)) {
    alert('Некорректное значение count');
    return;
  }

  Counter.count = parsedCount;

  const operation = prompt('Введите операцию: add или sub');
  if (operation === null) return;

  const valueRaw = prompt('Введите value (число):');
  if (valueRaw === null) return;

  const value = Number(valueRaw);
  if (!Number.isFinite(value)) {
    alert('Некорректное value');
    return;
  }

  if (operation === 'add') {
    Counter.add(value);
  } else if (operation === 'sub') {
    Counter.sub(value);
  } else {
    alert('Некорректная операция. Используйте add или sub');
    return;
  }

  alert(`Текущее значение count: ${Counter.count}`);
}
