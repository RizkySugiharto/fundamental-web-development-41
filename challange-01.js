// const INPUT = "6287822114455"
// const INPUT = "6287822113"
const INPUT = "62812345678a901"
const sanitized62INPUT = INPUT.replace("62", "")
let output = "";

if (!INPUT.startsWith("62")) {
    console.error("Error: Nomor harus menggunakan kode negara 62 di awal");
} else if (INPUT.replaceAll(/\d+/g, '') !== '') {
    console.error("Error: Input harus berupa digit semua");
} else if (sanitized62INPUT.length < 10 || sanitized62INPUT.length > 13) {
    console.error("Error: Jumlah digit nomor HP harus 10-13 digit (tidak termasuk kode negara 62)");
} else {
    output = INPUT.replace(/.{3}$/, "***");
    console.log(output);
}