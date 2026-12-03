console.log("=== Exercise 01 ===")
function exercise01(n) {
    console.log(n % 2 == 0 ? "Even Number" : "Odd Number")
}
exercise01(25)
exercise01(2)



console.log("=== Exercise 02 ===")
function exercise02(n) {
    for (let i = 2; i < n; i++) {
        if (n % i == 0) {
            console.log("Not a prime number");
            return;
        }
    }
    console.log("Prime number");
}
exercise02(7)
exercise02(6)



console.log("=== Exercise 03 ===")
function exercise03(n) {
    let result = 0;
    for (let i = 1; i <= n; i++) {
        result += i;
    }
    console.log(result);
}
exercise03(5)
exercise03(3)




console.log("=== Exercise 04 ===")
function exercise04(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    console.log(result);
}
exercise04(4)
exercise04(6)




console.log("=== Exercise 05 ===")
function exercise05(n) {
    // let arr = [0, 1, 1];

    // for (let i = 2; i < n; i++) {
    //     arr.push(arr[i-1] + arr[i]);
    // }

    // console.log(arr[arr.length-1]);

    let preN = 1;
    let crrntN = 1;

    if (n == 0) return 0;
    if (n == 1) return 1;

    for (let i = 2; i < n; i++) {
        const preCrrntN = crrntN;
        crrntN = preN + crrntN;
        preN = preCrrntN;
    }

    console.log(crrntN);
}
exercise05(15)
exercise05(3)



