const Mahasiwa = { nama : "andhika", npm : 50424130 , umur : 20}
const {nama , npm, umur} = Mahasiwa;
console.log("nama saya", nama , "npm saya", npm , "umur saya" , umur)


const Mahasiwa_Baru = {Mahasiwa, semester : 5};
console.log(Mahasiwa_Baru)//menambahkan



console.log("=========================")
const AbsenKelas = [
    {
        nama : "dhk",
        kelas : "2ia20",
        umur : 20,
        BB : 65.2
    },
    {
        nama : "dhs",
        kelas : "2ia20",
        umur : 22,
        BB : 61.2
    },
    {
        nama : "dha",
        kelas : "2ia20",
        umur : 21,
        BB : 62.1
    }
]

AbsenKelas.map(({nama , kelas , umur , BB}) => {
    console.log(`${nama} ${kelas} ${umur} ${BB}`)
})