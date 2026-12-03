//  CONDITIONAL STATEMENTS  : Untuk memberikan keputusan

// If
const age = 20;
if (age >= 17) {
    console.log("You can create an identity card");
    console.log(">>>");
}

if (age >= 17) console.log("You can create an identity card");

// If Else
/*
    Syntax:

    if (condition) {
        Block of code
    } else {
        Block of code
    }
*/
const totalPrice = 100_000
const paymentCustomer = 50_000

if (paymentCustomer >= totalPrice) {
    console.log("Paymeent success");
} else {
    console.log("Paymeent failed");
}

// Nested If
/*
    Syntax:

    if (condition) {
        Block of code
    } else if (condition) {
        Block of code
    } else if (condition) {
        Block of code
    } ... {
        Block of code
    } else {
        Block of code
    }
*/
const examScore = 50;

if (examScore >= 90) {
    console.log("Grade: A");
} else if (examScore > 80) {
    console.log("Grade: B");
} else if (examScore >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: D");
}

// Switch Case
const grade = 'A';

switch (grade) {
    case 'A':
        console.log("Excellent");
        break;
    case 'B':
        console.log("Good");
        break;
    case 'C':
        console.log("Average");
        break;
    default:
        console.log("Lowest");
        break;
}



