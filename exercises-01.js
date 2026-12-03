// Exercise 01
function exercise01(length, width) {
    console.log(length * width);
}

console.log("Exercise 01:");
exercise01(5, 3)
exercise01(7, 4)
console.log("\n");

// Exercise 02
function exercise02(length, width) {
    console.log(length*2 + width*2);
}

console.log("Exercise 02:");
exercise02(5, 3)
exercise02(7, 4)
console.log("\n");

// Exercise 03
function exercise03(radius) {
    console.log(`diameter = ${radius*2}, circumference = ${2*Math.PI*radius}, area = ${Math.PI*radius**2}`)
}

console.log("Exercise 03:");
exercise03(5)
exercise03(7)
console.log("\n");

// Exercise 04
function exercise04(a, b) {
    console.log(180 - a - b)
}

console.log("Exercise 04:");
exercise04(80, 65)
exercise04(70, 55)
console.log("\n");

// Exercise 05
function exercise05(days) {
    let y = Math.trunc(days / 365);
    let m = Math.trunc((days - y * 365) / 30);
    let d = Math.trunc(days - y * 365 - m * 30);
    console.log(`${y} year${y > 1 ? 's' : ''}, ${m} month${m > 1 ? 's' : ''}, ${d} day${d > 1 ? 's' : ''}`)
}

console.log("Exercise 05:");
exercise05(400)
exercise05(366)
console.log("\n");

// Exercise 06
function exercise06(date1, date2) {
    let d1 = new Date(date1);
    let d2 = new Date(date2);
    console.log(Math.abs(d1 - d2) / 1000 / 60 / 60 / 24)
}

console.log("Exercise 06:");
exercise06("2022-01-20", "2022-01-22")
exercise06("2022-01-22", "2022-01-19")
exercise06("2023-01-18", "2022-02-25")
console.log("\n");