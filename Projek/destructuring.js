const username = {
    nama : "dhika",
    kelas : "3IA20",
    jurusan : "IT"
};
const {nama, kelas, jurusan} = username

console.log(nama)
console.log(kelas)
console.log(jurusan)





//destructuring array
const hewan = ["sapi" , "kuda", "babi"]

const [hewan1,,hewan3] = hewan
console.log(hewan1)
console.log(hewan3)


//projek
const api = {
    user: {
        id: 111,
        name: "dhika",
        class: "3IA20",
        tempat_Lahir: "jakarta",
        contact: {
            email: "andhikaputra0401@gmail.com",
            no_hp: "083821808452"
        }
    },
    
}