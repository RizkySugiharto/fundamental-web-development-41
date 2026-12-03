const a = 0.1;
const b = 0.2;
const c = a + b;
console.log(Number(c.toPrecision(4)));

// PRIMITIVE DATA TYPES
// - String
// - Number
// - Boolean
// - Undefined & Null

// STRING   : Tipe data yang nilainya diapit dengan '....' / "...." / `....`
let campusName = 'Purwadhika BSD';
console.log(typeof campusName);
let randomString = '12345';
console.log(typeof randomString);

// NUMBER
let score = 100;
let discount = 10.5;
console.log(typeof score);
console.log(typeof discount);

// BOOLEAN  : TIpe data yang berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;

// UNDEFINED & NULL
let startNumber;
let endNumber = null;

console.log(startNumber);
startNumber = 1000;

// STRING LITERALS
let fullName = 'Ucup';
let address = 'Bandung';
let age = 32;

// Halo, nama saya adalah fullName. Rumah sara ada di address, dan umur saya yaitu age.
console.log('Halo, nama saya adalah ' + fullName + '. Rumah sara ada di ' + address + ', dan umur saya yaitu ' + age + '.');
console.log(`Halo, nama saya adalah ${fullName}. Rumah sara ada di ${address}, dan umur saya yaitu ${age}.`);


