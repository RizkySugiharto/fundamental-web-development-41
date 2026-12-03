// Task. Untuk menampilkan kalimat 'Hello JCWD!' sebanyak 10x

console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');
console.log('Hello JCWD!');


// FOR LOOP
/*
    Syntax:
    for (first condition; condition; exit way) {
        Block of code/task
    }
*/
// i=1; 1<=10? true
// i=2; 2<=10? true
// i=3; 4<=10? true
// i=5; 5<=10? true
// i=6; 6<=10? true
// i=7; 7<=10? true
// i=8; 8<=10? true
// i=9; 9<=10? true
// i=10; 10<=10? true
for (let i=1; i<=10; i++) {
    console.log('Hello JCWD!'); // 10x
}

// i=0; 0<3? true
// i=1; 1<3? true
// i=2; 2<3? true
// i=3; 3<3? false
for (let i=0; i<3; i++) {
    console.log(i); // 0 --> 1 --> 2
}


// for (let i=0; i<3; i--) {
//     console.log(i);
// }

// for (let i=-10; i<10; i--) {
//     console.log(i);
// }

// WHILE LOOP
/*
    Syntax:
    while(condition) {
        Block of code/task
    }
*/
let i=1;
while (i < 5) {
    console.log(i);
    i++;
}

// DO WHILE
/*
    Syntax:
    do {
        Block of code/task
    } while(condition)
*/
let init=1;
do {
    console.log(init);
    init++;
} while (init <= 5)

{
    let i=0;
    while (i < 0) {
        console.log(i);
        i++;
    }
}

{
    let x=0;
    do {
        console.log(x);
        x++;
    } while (x < 0)
}