/**
 * Create a function to convert Excel sheet column title to its corresponding column number.
 * @param {string} column 
 */
function exercise01(column) {
    const translator = {
        A: 1,
        B: 2,
        C: 3,
        D: 4,
        E: 5,
        F: 6,
        G: 7,
        H: 8,
        I: 9,
        J: 10,
        K: 11,
        L: 12,
        M: 13,
        N: 14,
        O: 15,
        P: 16,
        Q: 17,
        R: 18,
        S: 19,
        T: 20,
        U: 21,
        V: 22,
        W: 23,
        X: 24,
        Y: 25,
        Z: 26,
    };
    let result = 0;

    for (const cIdx in column.toUpperCase()) {
        result += (translator[column[cIdx]] ?? 0) * (26 * (column.length - (parseInt(cIdx) + 1)) || 1);
    }

    return result;
}

console.log("=== Exercise 1 ===");
console.log(exercise01('B'));
console.log(exercise01('AB'));
console.log(exercise01('ZASA'));



/**
 * Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
 * @param {number[]} arr
 */
function exercise02(arr) {
    for (const n of arr) {
        if (arr.indexOf(n) === arr.lastIndexOf(n)) {
            return n;
        }
    }
    return null;
}

console.log("=== Exercise 2 ===");
console.log(exercise02([2, 2, 1]));
console.log(exercise02([4, 1, 2, 1, 2]));
console.log(exercise02([1]));



/**
 * Given two strings s and t, return true if t is an anagram of s, and false otherwise.
 * An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using
 * all the original letters exactly once.
 * @param {string} s
 * @param {string} t
 */
function exercise03(s, t) {
    const sortedS = new Array(...s).sort();
    const sortedT = new Array(...t).sort();

    return sortedS.length === sortedT.length && sortedS.every((v, i) => v === sortedT[i]);
}

console.log("=== Exercise 3 ===");
console.log(exercise03("anagram", "nagaram"));
console.log(exercise03("rat", "cat"));



/**
 * You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In
 * how many distinct ways can you climb to the top?
 * @param {number} n
 */
function exercise04(n) {
    const factorial = n => Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1);
    return n <= 2 ? factorial(n) / factorial(n - 2) : factorial(n) / (2 * factorial(n - 2))
}

console.log("=== Exercise 4 ===");
console.log(exercise04(2));
console.log(exercise04(3));


