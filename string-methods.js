// METHODS   : Code siap pakai, berfungsi untuk manipulasi data

// STRING METHODS
// Slice
// .slice(startIndex, endIndex)
const description = 'Lorem ipsum dolor amet';
console.log(description.slice(0, 5)); // slice index ke-9 sampai ke-4 ---> 'Lorem'
console.log(description.slice(3, 6)); // slice index ke-3 sampai ke-6 ---> 'em '
console.log(description.slice(8, 4)); // Outputnya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000));

// Subsrting
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrograman';
console.log(title.substring(0, 5)); // slice index ke-0 sampai index ke-4
console.log(title.substring(5, 0)); // Direverse .substring(0, 5)
console.log(title.substring(1000, 0));

// Reokace
// .replace(findText, newText)
const desc = "Belajar pemorgraman Javascript dan Typescript";
console.log(desc.replace("Javascript", "Typescript"));

// ToUpperCase & ToLowerCase
// .toUppercase -> Mengkonversi menjadi huruf besar
// .toLowercase -> Mengkonversi menjadi huruf kecil
const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

// IndexOf & LastIndexOf
// .indexOf -> Mencari index suaty data
// .lastIndexOf -> Mencari index suaty data
const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

// Search
// .search(findText) -> Mencari suatu teks, outputnya berupa index pertama dari suatu teks yang dicari
const Description = "Belajar web Development";
console.log(Description.search('web'));



