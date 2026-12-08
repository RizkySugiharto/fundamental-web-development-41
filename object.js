// MUTABLE vs IMMUTABLE
// IMMUTABLE
let fullName = 'M Defryan';
fullName[0] = 'S'; // Tidak merubah fullName
fullName = 'S Defryan'; // Harus di re-create
console.log(fullName);


// MUTABLE
const fruits = ['Anggur'];
fruits.push('Nanas');
console.log(fruits);


const vegetables = ['Brokoli', 'Sawi'];
const newVegetable = vegetables;
newVegetable.push('Kangkung');
console.log(newVegetable);
console.log(vegetables);

// Spread Operator (untuk menghindari reference data/type)
{
    const vegetables = ['Brokoli', 'Sawi'];
    const newVegetable = [...vegetables];
    newVegetable.push('Wortel');
    console.log(newVegetable);
    console.log(vegetables);

    const user = {
        username: 'defryan'
    }
    const newUser = {...user};
    newUser.passsword = 'abc12345';
    console.log(user);
    console.log(newUser);
}



// Destructurin Assignment
const foods = ['Ayam Goreng', 'Nasi Uduk', 'Nasi Padang'];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
    const studentPwd = {
        fullName: 'Immanuel',
        address: 'Bintaro',
        age: 25,
    }

    const { fullName, address, age } = studentPwd;
    console.log(fullName);
    console.log(address);
    console.log(age);
}

