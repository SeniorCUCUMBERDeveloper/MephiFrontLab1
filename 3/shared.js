'use strict';

function isNaturalNumber(value) {
  return Number.isInteger(value) && value > 0;
}

function parseNumberList(input) {
  return input
    .split(/[\s,;]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 0)
    .map(Number);
}

function parseNaturalNumbersList(input) {
  return parseNumberList(input).filter((value) => Number.isFinite(value));
}

function validateNaturalNumbers(values) {
  return values.length > 0 && values.every(isNaturalNumber);
}

function validateNumberList(values) {
  return values.length > 0 && values.every((value) => Number.isFinite(value));
}

function sortNaturalNumbersAscending(values) {
  return [...values].sort((a, b) => a - b);
}

function remaindersByFive(values) {
  return values.map((value) => value % 5);
}

function isValidBracketSequence(sequence) {
  const stack = [];

  for (const symbol of sequence) {
    if (symbol === '(') {
      stack.push(symbol);
      continue;
    }

    if (symbol === ')') {
      if (stack.length === 0) {
        return false;
      }
      stack.pop();
      continue;
    }

    return false;
  }

  return stack.length === 0;
}

function deepClone(value) {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => deepClone(item));
  }

  const result = {};
  for (const [key, nestedValue] of Object.entries(value)) {
    result[key] = deepClone(nestedValue);
  }
  return result;
}

function askForNumber(message) {
  while (true) {
    const raw = prompt(message);
    if (raw === null) {
      return null;
    }

    const value = Number(raw);
    if (Number.isFinite(value)) {
      return value;
    }

    alert('Некорректный ввод. Нужно число.');
  }
}

function askForNumberList(message) {
  while (true) {
    const raw = prompt(message);
    if (raw === null) {
      return null;
    }

    const values = parseNumberList(raw);
    if (validateNumberList(values)) {
      return values;
    }

    alert('Некорректный ввод. Нужен непустой список чисел.');
  }
}

function askForNaturalNumberList(message) {
  while (true) {
    const raw = prompt(message);
    if (raw === null) {
      return null;
    }

    const values = parseNaturalNumbersList(raw);
    if (validateNaturalNumbers(values)) {
      return values;
    }

    alert('Некорректный ввод. Нужен непустой список натуральных чисел.');
  }
}

function askForObjectJson(message) {
  while (true) {
    const raw = prompt(message);
    if (raw === null) {
      return null;
    }

    try {
      const parsed = JSON.parse(raw);
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed;
      }
      alert('Нужен именно объект (не массив и не примитив).');
    } catch {
      alert('Некорректный JSON. Попробуйте снова.');
    }
  }
}
