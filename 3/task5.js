'use strict';

function runTask5() {
  const sourceObject = askForObjectJson(
    'Задание 5. Введите объект в JSON (например {"user":{"name":"Андрей","marks":[5,4]},"group":"Б23-515"})'
  );
  if (sourceObject === null) return;

  const copy = deepClone(sourceObject);

  alert(
    [
      'Задание 5. Глубокое копирование объекта:',
      `Оригинал: ${JSON.stringify(sourceObject)}`,
      `Копия: ${JSON.stringify(copy)}`,
      sourceObject !== copy
        ? 'Копия указывает на другую область памяти.'
        : 'Копия НЕ отделена от оригинала.'
    ].join('\n')
  );
}
