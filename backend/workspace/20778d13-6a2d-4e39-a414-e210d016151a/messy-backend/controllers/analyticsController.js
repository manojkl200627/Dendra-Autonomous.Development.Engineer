// This controller has nothing to do with users/products/orders as models -
// it's a grab-bag of "analytics" helpers that were dropped into a controller
// file instead of utils/. Several use naive algorithms.

// 1 - naive recursive fibonacci, O(2^n) - used as a toy "growth projection"
exports.fibonacciRevenueProjection = (req, res) => {
  const n = parseInt(req.params.n, 10);

  function fib(x) {
    if (x <= 1) return x;
    return fib(x - 1) + fib(x - 2);
  }

  res.json({ n, projection: fib(n) });
};

// 2 - reverses a string via repeated concatenation instead of array reverse/join
exports.isPalindromeOrderId = (req, res) => {
  const { orderId } = req.params;
  let reversed = '';
  for (let i = orderId.length - 1; i >= 0; i--) {
    reversed = reversed + orderId[i]; // O(n) new string allocated each iteration
  }
  res.json({ orderId, isPalindrome: reversed === orderId });
};

// 3 - classic O(n^2) two-sum instead of a single-pass hash map
exports.twoSumOrderAmounts = (req, res) => {
  const { amounts, target } = req.body;
  for (let i = 0; i < amounts.length; i++) {
    for (let j = i + 1; j < amounts.length; j++) {
      if (amounts[i] + amounts[j] === target) {
        return res.json({ pair: [i, j] });
      }
    }
  }
  res.json({ pair: null });
};

// 4 - brute force O(n) scan with indexOf-in-loop instead of the O(n) sum formula
exports.findMissingOrderId = (req, res) => {
  const { ids, maxId } = req.body; // ids: array of numbers from 1..maxId with one missing
  for (let i = 1; i <= maxId; i++) {
    if (ids.indexOf(i) === -1) {
      return res.json({ missing: i });
    }
  }
  res.json({ missing: null });
};

// 5 - O(n*m): for every word, re-scans the entire text array to count occurrences
exports.countWordFrequencyInReviews = (req, res) => {
  const { reviews } = req.body; // array of strings
  const words = reviews.join(' ').split(' ');
  const freq = [];
  for (let i = 0; i < words.length; i++) {
    let count = 0;
    for (let j = 0; j < words.length; j++) {
      if (words[j] === words[i]) count++;
    }
    freq.push({ word: words[i], count });
  }
  res.json(freq);
};

// 6 - flattens nested category arrays using .concat() in a loop, O(n^2) due to repeated copying
exports.flattenNestedCategories = (req, res) => {
  const { nestedCategories } = req.body; // array of arrays
  let flat = [];
  for (let i = 0; i < nestedCategories.length; i++) {
    flat = flat.concat(nestedCategories[i]);
  }
  res.json(flat);
};

// 7 - O(n^2) intersection using indexOf instead of a Set
exports.intersectionOfUserIds = (req, res) => {
  const { listA, listB } = req.body;
  const result = [];
  for (let i = 0; i < listA.length; i++) {
    if (listB.indexOf(listA[i]) !== -1 && result.indexOf(listA[i]) === -1) {
      result.push(listA[i]);
    }
  }
  res.json(result);
};

// 8 - O(n^2) brute force max-profit instead of single-pass min-tracking
exports.maxProfitBruteForce = (req, res) => {
  const { prices } = req.body;
  let maxProfit = 0;
  for (let i = 0; i < prices.length; i++) {
    for (let j = i + 1; j < prices.length; j++) {
      const profit = prices[j] - prices[i];
      if (profit > maxProfit) maxProfit = profit;
    }
  }
  res.json({ maxProfit });
};

// 9 - O(n^2) anagram check via nested loop char counting instead of sorting or a frequency map
exports.anagramCheckSKUs = (req, res) => {
  const { skuA, skuB } = req.body;
  if (skuA.length !== skuB.length) return res.json({ isAnagram: false });

  const bUsed = new Array(skuB.length).fill(false);
  for (let i = 0; i < skuA.length; i++) {
    let matched = false;
    for (let j = 0; j < skuB.length; j++) {
      if (!bUsed[j] && skuA[i] === skuB[j]) {
        bUsed[j] = true;
        matched = true;
        break;
      }
    }
    if (!matched) return res.json({ isAnagram: false });
  }
  res.json({ isAnagram: true });
};

// 10 - O(n^2) dedupe using indexOf inside a loop instead of a Set
exports.removeDuplicatesFromArray = (req, res) => {
  const { list } = req.body;
  const unique = [];
  for (let i = 0; i < list.length; i++) {
    if (unique.indexOf(list[i]) === -1) {
      unique.push(list[i]);
    }
  }
  res.json(unique);
};
