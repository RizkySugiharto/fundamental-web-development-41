/**
 * Write a function to get the lowest, highest and average value in the array (with and without sort function).
 * a. Example : arr = [12, 5, 23, 18, 4, 45, 32] → {lowest : 4, highest: 45, average: 19.8xxx}
 * 
 * @param {number[]} arr 
 */
function exercise01(arr) {
    let lowest = Infinity;
    let highest = -Infinity;
    let sumOfAll = 0;

    for (const n of arr) {
        if (n <= lowest) {
            lowest = n;
        }
        if (n >= highest) {
            highest = n;
        }
        sumOfAll += n;
    }

    return {
        lowest,
        highest,
        average: sumOfAll / arr.length
    };
}

console.log("===== Exercise 01 =====");
console.log(exercise01([12, 5, 23, 18, 4, 45, 32]));



/**
 * Write a function that takes an array of words and returns a string by concatenating the words in the array,
 * separated by commas and - the last word - by an 'and'.
 * a. Example : arr = ["apple", "banana", "cherry", "date"] → “apple,banana,cherry, and date”
 * 
 * @param {number[]} arr 
 */
function exercise02(arr) {
    arr[arr.length - 1] = ` and ${arr[arr.length - 1]}`;
    const concatenated = arr.join(',');

    return concatenated;
}

console.log("===== Exercise 02 =====");
console.log(exercise02(["apple", "banana", "cherry", "date"]));



/**
 * Write a function from a given array of numbers and return the second smallest number
 * a. Example : numbers = [5, 3, 1, 7, 2, 6] → 2
 * 
 * @param {number[]} arr 
 */
function exercise03(arr) {
    return arr.sort((a, b) => a - b)[1];
}

console.log("===== Exercise 03 =====");
console.log(exercise03([5, 3, 1, 7, 2, 6]));



/**
 * Write a function to calculate each element in the same position from two arrays of integer.
 * Assume both arrays are of the same length.
 * a. Example : [1, 2, 3] + [3, 2, 1] → [4, 4, 4]
 * 
 * @param {number[]} arr1 
 * @param {number[]} arr2 
 */
function exercise04(arr1, arr2) {
    const arrN = [];
    for (const i in arr1) {
        arrN[i] = arr1[i] + arr2[i];
    }

    return arrN
}

console.log("===== Exercise 04 =====");
console.log(exercise04([1, 2, 3], [3, 2, 1]));



/**
 * Write a function that adds an element to the end of an array.
 * However, the element should only be added if it is not already in the array.
 * a. Example : arr = [1, 2, 3, 4], newElement = 4 → [1, 2, 3, 4]
 * b. Example : arr = [1, 2, 3, 4], newElement = 7 → [1, 2, 3, 4, 7]
 * 
 * @param {number[]} arr
 * @param {number} newElement
 */
function exercise05(arr, newElement) {
    if (!new Set(arr).has(newElement)) {
        arr.push(newElement);
    }

    return arr;
}

console.log("===== Exercise 05 =====");
console.log(exercise05([1, 2, 3, 4], 4));
console.log(exercise05([1, 2, 3, 4], 7));



/**
 * Write a function from a given array of mixed data types and return the sum of all the number
 * a. Example : mixedArray = ["3", 1, "string", null, false, undefined, 2] → 3
 * 
 * @param {any[]} mixedArray
 */
function exercise06(mixedArray) {
    let sumOfAllNumbers = 0;
    for (const item of mixedArray) {
        if (typeof item === 'number') {
            sumOfAllNumbers += item;
        }
    }

    return sumOfAllNumbers;
}

console.log("===== Exercise 06 =====");
console.log(exercise06(["3", 1, "string", null, false, undefined, 2]));



/**
 * Write a function to insert multiple given integer (not an array) to an array and have a maximum size input. The
 * array can only have a maximum size from a given input. (if the maximum size of the given input is 5 than the array
 * can only contain 5 elements).
 * a. Example :
 *  ■ maxSize = 5, given integers is 5, 10, 24, 3, 6, 7, 8
 *  The function will return [5, 10, 24, 3, 6]
 * 
 * @param {number} maxSize
 * @param {number[]} numbers
 */
function exercise07(maxSize, ...numbers) {
    return numbers.slice(0, maxSize);
}

console.log("===== Exercise 07 =====");
console.log(exercise07(5, 5, 10, 24, 3, 6, 7, 8));



/**
 * Write a function that will combine 2 given array into one array
 * a. Example : arr1 = [1, 2, 3], arr2 = [4, 5, 6] → [1, 2, 3, 4, 5, 6]
 * 
 * @param {number[]} arr1
 * @param {number[]} arr2
 */
function exercise08(arr1, arr2) {
    return arr1.concat(arr2);
}

console.log("===== Exercise 08 =====");
console.log(exercise08([1, 2, 3], [4, 5, 6]));



/**
 * Write a function to find duplicate values in an array
 * a. Example : arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]
 * 
 * @param {number[]} arr
 */
function exercise09(arr) {
    const foundItems = new Set();
    const duplicatedItems = new Set();

    for (const n of arr) {
        if (foundItems.has(n)) {
            duplicatedItems.add(n);
            continue;
        }
        foundItems.add(n);
    }

    return new Array(...duplicatedItems.values());
}

console.log("===== Exercise 09 =====");
console.log(exercise09([1, 2, 2, 2, 3, 3, 4, 5, 5]));



/**
 * Based on the array below write a function that will return primitive data types only.
 * a. let arr = [1, [], undefined, {}, "string", {}, []];
 * b. The function will return [1, undefined, “string”]
 * 
 * @param {any[]} arr
 */
function exercise10(arr) {
    let result = [];
    for (const item of arr) {
        if (typeof item !== 'object' && typeof item !== 'function' && typeof item !== 'symbol') {
            result.push(item);
        }
    }
}

console.log("===== Exercise 10 =====");
console.log(exercise10([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));

/**
 * Based on the array below write a function that will return primitive data types only.
 * a. let arr = [1, [], undefined, {}, "string", {}, []];
 * b. The function will return [1, undefined, “string”]
 * 
 * @param {any[]} arr
 */
function exercise11(arr) {
    let result = [];
    for (const item of arr) {
        if (typeof item !== 'object' && typeof item !== 'function' && typeof item !== 'symbol') {
            result.push(item);
        }
    }

    return result;
}

console.log("===== Exercise 11 =====");
console.log(exercise11([1, [], undefined, {}, "string", {}, []]));



/**
 * Write a function from the below array of number that will return sum of duplicate values.
 * a. let arr = [10, 20, 40, 10, 50, 30, 10, 60, 10];
 * b. The function will return 40
 * 
 * @param {any[]} arr
 */
function exercise12(arr) {
    const foundItems = new Set();
    const duplicatedItems = new Set();
    let sumOfAll = 0;

    for (const n of arr) {
        if (duplicatedItems.has(n)) {
            sumOfAll += n;
            continue;
        }
        if (foundItems.has(n)) {
            duplicatedItems.add(n);
            sumOfAll += n * 2;
            continue;
        }
        foundItems.add(n);
    }

    return sumOfAll;
}

console.log("===== Exercise 12 =====");
console.log(exercise12([10, 20, 40, 10, 50, 30, 10, 60, 10]));



/**
 * Write a game of rock, paper, scissor function that will return 'Win' or 'Lose'. The function will randomly pick
 * between rock, paper, or scissor.
 * a. Example: if you throw a rock as an argument and the function pick a scissor then it will return 'Win'
 * 
 * @param {'rock' | 'paper' | 'scissor'} player
 */
function exercise13(player) {
    const availableItems = ['rock', 'paper', 'scissor'];
    const system = availableItems[Math.ceil(Math.random() * (availableItems.length)) - 1];
    let result = 'Draw';

    if (player === 'rock' && system === 'paper') {
        result = 'Lose';
    } else if (player === 'rock' && system === 'scissor') {
        result = 'Win';
    } else if (player === 'paper' && system === 'rock') {
        result = 'Win';
    } else if (player === 'paper' && system === 'scissor') {
        result = 'Lose';
    } else if (player === 'scissor' && system === 'rock') {
        result = 'Lose';
    } else if (player === 'scissor' && system === 'paper') {
        result = 'Win';
    }

    console.log(`Player [${player}]  x  System [${system}]  =>  Player ${result}!`);

    return result;
}

console.log("===== Exercise 13 =====");
exercise13('paper');
exercise13('rock');
exercise13('scissor');

