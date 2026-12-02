// let angka = (a, b, c) => {
//     return a + b * c
// };
// console.log(angka(3, 3, 2));


// let huruf = (a, b, c) => a + b * c;
// console.log(huruf(3, 3, 2)); 

// const kali = () => {
//     console.log("kali");
// }


// const angka = (A , B) => {
//     return A + B;
// };
// console.log(angka(1, 2));

// const pencet = () => {
//     alert("klik disini");
// };
// <button onClick={pencet}>klik</button>


// function sapa() {
//   console.log("Halo Andhika");
// }sapa();


// console.log("=========================================")


console.log("BELAJAR ARRAY METHOD")

console.log("===========================================")

function saya (nama){
    return "hay" + nama;
}
const sayang = (nama) => {
    return "halo" + nama;
}

console.log(saya("dhika"))
console.log(sayang("hewan"))


console.log("===========================================")


const angka = [1,2,3,4,5];
const hasil = angka.map((item) => item + 2);
console.log(hasil)




console.log("===========================================")




const Angka = [10,11,12,13,14,15];
const filter = Angka.filter(num => num % 2 ===0);
console.log(filter)

console.log("===========================================")


const identitas = [
    {nama: "dhika", asal: "bekasi", umur: 19, student: true},
    {nama: "ida", asal: "jambi", umur: 20, student: false},
    {nama: "buday", asal: "jatim", umur: 28, student: true},
];
const update = identitas.filter(up => up.student);
console.log(update);


console.log("===========================================")
console.log("===========================================")


const user = [
    {nama: "bagus", umur: 20, status: true},
    {nama: "agus", umur: 19, status: false},
    {nama: "aguye", umur: 21, status: true},
    {nama: "oii", umur: 12, status: false},
];

// const users2 = user.filter(num => num.status && num.umur >= 20);
const user1 = user.filter(num => num.umur >= 19);
console.log(user1)

