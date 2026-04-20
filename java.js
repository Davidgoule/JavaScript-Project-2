// ============================================
//         STRING MANIPULATION FUNCTIONS
// ============================================

/**

- Reverses a given string.
- @param {string} str
- @returns {string}
  */
  function reverseString(str) {
  return str.split(””).reverse().join(””);
  }

/**

- Counts the number of characters in a string.
- @param {string} str
- @returns {number}
  */
  function countCharacters(str) {
  return str.length;
  }

/**

- Capitalizes the first letter of each word in a sentence.
- @param {string} sentence
- @returns {string}
  */
  function capitalizeWords(sentence) {
  return sentence
  .split(” “)
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
  .join(” “);
  }

// ============================================
//             ARRAY FUNCTIONS
// ============================================

/**

- Finds the maximum value in an array of numbers.
- @param {number[]} arr
- @returns {number}
  */
  function findMaximum(arr) {
  return Math.max(…arr);
  }

/**

- Finds the minimum value in an array of numbers.
- @param {number[]} arr
- @returns {number}
  */
  function findMinimum(arr) {
  return Math.min(…arr);
  }

/**

- Calculates the sum of all elements in an array.
- @param {number[]} arr
- @returns {number}
  */
  function sumArray(arr) {
  return arr.reduce((total, current) => total + current, 0);
  }

/**

- Filters elements from an array based on a given condition.
- @param {any[]} arr
- @param {Function} condition - A function that returns true to keep the element
- @returns {any[]}
  */
  function filterArray(arr, condition) {
  return arr.filter(condition);
  }

// ============================================
//           MATHEMATICAL FUNCTIONS
// ============================================

/**

- Calculates the factorial of a given number.
- @param {number} n
- @returns {number}
  */
  function factorial(n) {
  if (n < 0) return undefined; // Factorial is not defined for negative numbers
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
  }

/**

- Checks if a number is prime.
- @param {number} n
- @returns {boolean}
  */
  function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
  if (n % i === 0) return false;
  }
  return true;
  }

/**

- Generates the Fibonacci sequence up to a given number of terms.
- @param {number} terms
- @returns {number[]}
  */
  function fibonacci(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];

const sequence = [0, 1];
for (let i = 2; i < terms; i++) {
sequence.push(sequence[i - 1] + sequence[i - 2]);
}
return sequence;
}

// ============================================
//                   TESTS
// ============================================

// — String Functions —
console.log(”=== String Manipulation ===”);
console.log(reverseString(“Hello World”));          // “dlroW olleH”
console.log(countCharacters(“JavaScript”));         // 10
console.log(capitalizeWords(“hello world from js”)); // “Hello World From Js”

// — Array Functions —
console.log(”\n=== Array Functions ===”);
const numbers = [3, 7, 1, 9, 4, 6];
console.log(findMaximum(numbers));                  // 9
console.log(findMinimum(numbers));                  // 1
console.log(sumArray(numbers));                     // 30
console.log(filterArray(numbers, (n) => n > 4));    // [7, 9, 6]

// — Mathematical Functions —
console.log(”\n=== Mathematical Functions ===”);
console.log(factorial(6));                          // 720
console.log(isPrime(17));                           // true
console.log(isPrime(18));                           // false
console.log(fibonacci(8));                          // [0, 1, 1, 2, 3, 5, 8, 13]