/*
    Buat progam untuk menghitung total belanja customer degan ketentuan:
    1. Apabila total belanja >= 200.000 dan memiliki member -> Akan mendapatkan diskon sebesar 5%
    1. Apabila total belanja >= 200.000 dan tidak memiliki member -> Akan mendapatkan diskon sebesar 3%
    1. Apabila total belanja < 200.000 (member/non-member) -> Tidak mendapatkan diskon

    Example:

        const totalPrice    = 210_000
        const isMember      = true

        Output:
            Total belanja   : Rp210.000
            Diskon          : 5%
            Potongan        : Rp.10.500
            Total Bayar     : Rp199.500
*/

// MY CODE
// const totalPrice = 210_000;
// const isMember = true;
// const minPurchaseForDiscount = 200_000;

// let discount = 0;

// if (totalPrice >= minPurchaseForDiscount && isMember) {
//     discount = 0.05;
// } else if (totalPrice >= minPurchaseForDiscount && !isMember) {
//     discount = 0.03;
// }

// const formatter = Intl.NumberFormat('id-ID');
// console.log(`Total Belanja  : Rp${formatter.format(totalPrice)}`);
// console.log(`Diskon         : ${discount * 100}%`);
// console.log(`Potongan       : Rp${formatter.format(totalPrice * discount)}`);
// console.log(`Total Bayar    : Rp${formatter.format(totalPrice - totalPrice * discount)}`);

// MY TUTOR'S CODE
const totalPrice = 210000;
const isMember = true;
const minPurchase = 200000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (totalPrice >= minPurchase && isMember === true) {
    discount = 0.05;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
} else if (totalPrice >= minPurchase && isMember === false) {
    discount = 0.03;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
} else {
    discount = 0;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
}
 
console.log(`
        Total Belanja: ${totalPrice} \n
        Diskon: ${discount}& \n
        Potongan: ${deduction} \n
        Total Bayar: ${totalPayment} \n
`);