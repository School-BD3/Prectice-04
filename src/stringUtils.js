const readline = require('readline');

function isPalindrome(str) {
  if (typeof str !== 'string') throw new TypeError('Вхід має бути рядком');
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return normalized === normalized.split('').reverse().join('');
}

function countWords(str) {
  if (typeof str !== 'string') throw new TypeError('Вхід має бути рядком');
  const words = str.trim().toLowerCase().match(/\b\w+\b/g) || [];
  const freq = {};
  let maxCount = 0;
  let mostFreqWord = null;

  words.forEach(word => {
    freq[word] = (freq[word] || 0) + 1;
    if (freq[word] > maxCount) {
      maxCount = freq[word];
      mostFreqWord = word;
    }
  });

  return {
    total: words.length,
    unique: Object.keys(freq).length,
    mostFrequent: mostFreqWord
  };
}

function truncate(str, max, suffix = '...') {
  if (typeof str !== 'string') throw new TypeError('Вхід має бути рядком');
  if (str.length <= max) return str;
  return str.slice(0, max) + suffix;
}


function reverseWords(str) {
  if (typeof str !== 'string') throw new TypeError('Вхід має бути рядком');
  return str.split(' ').reverse().join(' ');
}


function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
console.log('Виберіть функцію: 1-isPalindrome 2-countWords 3-truncate 4-reverseWords');

rl.question('Введіть номер функції: ', (choice) => {
  switch (choice.trim()) {
    case '1':
      rl.question('Введіть рядок: ', s => {
        console.log(isPalindrome(s));
        rl.close();
      });
      break;
    case '2':
      rl.question('Введіть рядок: ', s => {
        console.log(countWords(s));
        rl.close();
      });
      break;
    case '3':
      rl.question('Введіть рядок: ', s => {
        rl.question('Введіть max довжину: ', max => {
          console.log(truncate(s, Number(max)));
          rl.close();
        });
      });
      break;
    case '4':
      rl.question('Введіть рядок: ', s => {
        console.log(reverseWords(s));
        rl.close();
      });
      break;
    default:
      console.log('Невірний вибір');
      rl.close();
  }
});

module.exports = { isPalindrome, countWords, truncate, reverseWords, memoize };