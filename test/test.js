const assert = require('assert');
const { isPalindrome, countWords, truncate, reverseWords, memoize } = require('../src/stringUtils.js');

// isPalindrome
assert.strictEqual(isPalindrome('А роза упала на лапу Азора'), true);
assert.strictEqual(isPalindrome('hello'), false);
assert.strictEqual(isPalindrome(''), true);

// countWords
assert.deepStrictEqual(countWords('Hello world hello'), { total: 3, unique: 2, mostFrequent: 'hello' });
assert.deepStrictEqual(countWords(''), { total: 0, unique: 0, mostFrequent: null });

// truncate
assert.strictEqual(truncate('Hello World', 5), 'Hello...');
assert.strictEqual(truncate('Hi', 5), 'Hi');

// reverseWords
assert.strictEqual(reverseWords('Hello world from JS'), 'JS from world Hello');
assert.strictEqual(reverseWords('single'), 'single');

// memoize
let calls = 0;
const slowAdd = (a, b) => { calls++; return a + b; };
const memoAdd = memoize(slowAdd);
assert.strictEqual(memoAdd(1,2), 3);
assert.strictEqual(memoAdd(1,2), 3);
assert.strictEqual(calls, 1);

console.log('Усі тести пройдені!');