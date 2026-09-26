(function () {
  const exports = {};

  exports.fibonacciRevenueProjection = (req, res) => {
    const n = Math.max(0, parseInt(req.params.n, 10) || 0);
    if (n === 0) return res.json({ n, projection: 0 });
    let prev = 0, curr = 1;
    for (let i = 2; i <= n; i++) {
      const next = prev + curr;
      prev = curr;
      curr = next;
    }
    res.json({ n, projection: curr });
  };

  exports.isPalindromeOrderId = (req, res) => {
    const { orderId } = req.params;
    if (typeof orderId !== 'string') return res.json({ orderId, isPalindrome: false });
    const reversed = orderId.split('').reverse().join('');
    res.json({ orderId, isPalindrome: reversed === orderId });
  };

  exports.twoSumOrderAmounts = (req, res) => {
    const { amounts, target } = req.body;
    if (!Array.isArray(amounts)) return res.json({ pair: null });
    const map = new Map();
    for (let i = 0; i < amounts.length; i++) {
      const complement = target - amounts[i];
      if (map.has(complement)) {
        return res.json({ pair: [map.get(complement), i] });
      }
      map.set(amounts[i], i);
    }
    res.json({ pair: null });
  };

  exports.findMissingOrderId = (req, res) => {
    const { ids, maxId } = req.body;
    if (!Array.isArray(ids) || typeof maxId !== 'number') return res.json({ missing: null });
    const expectedSum = (maxId * (maxId + 1)) / 2;
    const actualSum = ids.reduce((acc, val) => acc + val, 0);
    res.json({ missing: expectedSum - actualSum });
  };

  exports.countWordFrequencyInReviews = (req, res) => {
    const { reviews } = req.body;
    if (!Array.isArray(reviews)) return res.json([]);
    const freqMap = new Map();
    for (const review of reviews) {
      if (typeof review !== 'string') continue;
      const words = review.trim().split(/\s+/);
      for (const word of words) {
        if (word) {
          freqMap.set(word, (freqMap.get(word) || 0) + 1);
        }
      }
    }
    const freq = Array.from(freqMap, ([word, count]) => ({ word, count }));
    res.json(freq);
  };

  exports.flattenNestedCategories = (req, res) => {
    const { nestedCategories } = req.body;
    if (!Array.isArray(nestedCategories)) return res.json([]);
    const flat = nestedCategories.flat();
    res.json(flat);
  };

  exports.intersectionOfUserIds = (req, res) => {
    const { listA, listB } = req.body;
    if (!Array.isArray(listA) || !Array.isArray(listB)) return res.json([]);
    const setB = new Set(listB);
    const result = [...new Set(listA)].filter(item => setB.has(item));
    res.json(result);
  };

  exports.maxProfitBruteForce = (req, res) => {
    const { prices } = req.body;
    if (!Array.isArray(prices) || prices.length === 0) return res.json({ maxProfit: 0 });
    let minPrice = prices[0];
    let maxProfit = 0;
    for (let i = 1; i < prices.length; i++) {
      if (prices[i] < minPrice) {
        minPrice = prices[i];
      } else {
        const profit = prices[i] - minPrice;
        if (profit > maxProfit) {
          maxProfit = profit;
        }
      }
    }
    res.json({ maxProfit });
  };

  exports.anagramCheckSKUs = (req, res) => {
    const { skuA, skuB } = req.body;
    if (typeof skuA !== 'string' || typeof skuB !== 'string' || skuA.length !== skuB.length) {
      return res.json({ isAnagram: false });
    }
    const charCount = new Map();
    for (let i = 0; i < skuA.length; i++) {
      charCount.set(skuA[i], (charCount.get(skuA[i]) || 0) + 1);
    }
    for (let i = 0; i < skuB.length; i++) {
      const char = skuB[i];
      if (!charCount.has(char)) return res.json({ isAnagram: false });
      const count = charCount.get(char) - 1;
      if (count === 0) {
        charCount.delete(char);
      } else {
        charCount.set(char, count);
      }
    }
    res.json({ isAnagram: charCount.size === 0 });
  };

  exports.removeDuplicatesFromArray = (req, res) => {
    const { list } = req.body;
    if (!Array.isArray(list)) return res.json([]);
    const unique = [...new Set(list)];
    res.json(unique);
  };

  exports.factorialSeries = (req, res) => {
    const n = Math.max(0, parseInt(req.params.n, 10) || 0);
    const series = [1];
    let current = 1;
    for (let i = 1; i <= n; i++) {
      current *= i;
      series.push(current);
    }
    res.json(series);
  };

  exports.findMedianBruteForce = (req, res) => {
    const { numbers } = req.body;
    if (!Array.isArray(numbers) || numbers.length === 0) return res.json({ median: null });
    const arr = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(arr.length / 2);
    const median = arr.length % 2 === 0 ? (arr[mid - 1] + arr[mid]) / 2 : arr[mid];
    res.json({ median });
  };

  exports.checkAllUnique = (req, res) => {
    const { list } = req.body;
    if (!Array.isArray(list)) return res.json({ allUnique: true });
    const allUnique = new Set(list).size === list.length;
    res.json({ allUnique });
  };

  exports.transposeMatrixSlow = (req, res) => {
    const { matrix } = req.body;
    if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0])) {
      return res.json([]);
    }
    const rows = matrix.length;
    const cols = matrix[0].length;
    const result = Array.from({ length: cols }, () => new Array(rows));
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        result[col][row] = matrix[row][col];
      }
    }
    res.json(result);
  };

  return exports;
})();