'use strict';

const MONTHS = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь'
];

function getMonthName(monthNumber) {
  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    return 'Некорректный номер месяца';
  }

  return MONTHS[monthNumber - 1];
}

function getFirstNPrimes(n) {
  if (!Number.isInteger(n) || n <= 0) {
    return [];
  }

  const primes = [];
  let candidate = 2;

  while (primes.length < n) {
    let isPrime = true;

    for (let i = 2; i * i <= candidate; i += 1) {
      if (candidate % i === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes.push(candidate);
    }

    candidate += 1;
  }

  return primes;
}

function normalizeWordsWithDots(input) {
  return input
    .split(',')
    .map((word) => word.trim())
    .filter((word) => word.length > 0)
    .join('.');
}

function isPalindrome(value) {
  const reversed = value.split('').reverse().join('');
  return value === reversed;
}
