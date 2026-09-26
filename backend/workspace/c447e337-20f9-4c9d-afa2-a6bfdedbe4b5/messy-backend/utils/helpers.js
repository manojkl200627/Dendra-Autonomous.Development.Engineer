// Grab-bag of helper functions. Not consistently imported/used across the
// project - some controllers reimplement logic that already exists here
// (e.g. dedupe, reverse) instead of importing from this file.

// 1
function deepCloneObject(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// 2 - string concatenation in a loop instead of split/reverse/join
function reverseStringLoop(str) {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

// 3 - checks divisibility all the way up to n instead of stopping at sqrt(n)
function isPrimeNaive(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 4
function sumArrayRecursive(arr, index = 0) {
  if (index >= arr.length) return 0;
  return arr[index] + sumArrayRecursive(arr, index + 1);
}

// 5 - loop-based capitalization, string built with += each time
function capitalizeWordsLoop(sentence) {
  const words = sentence.split(' ');
  let result = '';
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    result += word.charAt(0).toUpperCase() + word.slice(1) + ' ';
  }
  return result.trim();
}

// 6 - O(n^2) chunking: uses .slice() and .indexOf()-based bookkeeping in a nested loop
function chunkArrayNested(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    const chunk = [];
    for (let j = i; j < i + size && j < arr.length; j++) {
      chunk.push(arr[j]);
    }
    chunks.push(chunk);
  }
  return chunks;
}

// 7 - brute force: compares every word's length against every other word
function findLongestWordBruteForce(sentence) {
  const words = sentence.split(' ');
  let longest = '';
  for (let i = 0; i < words.length; i++) {
    let isLongest = true;
    for (let j = 0; j < words.length; j++) {
      if (words[j].length > words[i].length) {
        isLongest = false;
        break;
      }
    }
    if (isLongest) {
      longest = words[i];
      break;
    }
  }
  return longest;
}

// 8 - validates an email by looping character by character instead of a single regex test
function validateEmailRegexLoop(email) {
  let hasAt = false;
  let hasDot = false;
  for (let i = 0; i < email.length; i++) {
    if (email[i] === '@') hasAt = true;
    if (hasAt && email[i] === '.') hasDot = true;
  }
  return hasAt && hasDot;
}

// 9 - O(n) linear indexOf scan against existing ids array on every generation attempt
function generateRandomIdCollisionCheck(existingIds) {
  let id;
  do {
    id = Math.floor(Math.random() * 1000000).toString();
  } while (existingIds.indexOf(id) !== -1);
  return id;
}

// 10
function logExecutionTime(label, fn) {
  const start = Date.now();
  const result = fn();
  const end = Date.now();
  console.log(`${label} took ${end - start}ms`);
  return result;
}

// 11 - O(n^2) "contains subsequence" check re-scanning from the start each time
// instead of a two-pointer O(n) pass
function isSubsequenceBruteForce(sub, str) {
  for (let i = 0; i < sub.length; i++) {
    let found = false;
    for (let j = 0; j < str.length; j++) {
      if (str[j] === sub[i]) {
        found = true;
      }
    }
    if (!found) return false;
  }
  return true;
}

// 12 - naive fibonacci-based "is this a fibonacci number" check that
// regenerates the whole sequence from scratch for every call, no caching
function isFibonacciNumber(num) {
  let a = 0;
  let b = 1;
  while (a < num) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a === num;
}

// 13 - O(n^2) array rotation using repeated shift()+push() (shift is O(n) on
// its own, called n times) instead of slicing once
function rotateArraySlow(arr, k) {
  const result = [...arr];
  for (let i = 0; i < k; i++) {
    const first = result.shift(); // O(n) each call
    result.push(first);
  }
  return result;
}

// 14 - deep equality check for plain objects done by JSON.stringify comparison
// of every permutation of key order instead of a real recursive comparator
function shallowIsEqualLoop(objA, objB) {
  const keysA = Object.keys(objA);
  const keysB = Object.keys(objB);
  if (keysA.length !== keysB.length) return false;
  for (let i = 0; i < keysA.length; i++) {
    let matched = false;
    for (let j = 0; j < keysB.length; j++) {
      if (keysA[i] === keysB[j] && objA[keysA[i]] === objB[keysB[j]]) {
        matched = true;
      }
    }
    if (!matched) return false;
  }
  return true;
}

module.exports = {
  deepCloneObject,
  reverseStringLoop,
  isPrimeNaive,
  sumArrayRecursive,
  capitalizeWordsLoop,
  chunkArrayNested,
  findLongestWordBruteForce,
  validateEmailRegexLoop,
  generateRandomIdCollisionCheck,
  logExecutionTime,
  isSubsequenceBruteForce,
  isFibonacciNumber,
  rotateArraySlow,
  shallowIsEqualLoop,
};
