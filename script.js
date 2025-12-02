// String Manipulation Functions

// 1. Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence.split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Array Functions

// 4. Find Maximum
function findMaximum(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMinimum(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

// 7. Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// Mathematical Functions

// 8. Factorial
function factorial(n) {
    if (n < 0) return undefined; // Factorial not defined for negative numbers
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
}
// Example Usage
console.log(reverseString("hello"));
console.log(countCharacters("hello"));
console.log(capitalizeWords("hello world"));
console.log(findMaximum([1, 2, 3, 4, 5]));
console.log(findMinimum([1, 2, 3, 4, 5]));
console.log(sumArray([1, 2, 3, 4, 5]));
console.log(filterArray([1, 2, 3, 4, 5], num => num > 2));
console.log(factorial(5));
console.log(isPrime(7));
console.log(fibonacci(10));
