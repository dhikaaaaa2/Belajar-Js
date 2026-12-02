let nilai = 0;

const judul = document.getElementById('judul')
const btn = document.getElementById('btn')
const warna = document.getElementById('warna')

const angka = document.getElementById('angka')
const tambah = document.getElementById('tambah')
const kurang = document.getElementById('kurang')



 
btn.addEventListener("click", () => {
    judul.textContent = "aku andhika"
})

warna.addEventListener("click", () =>{
    judul.style.color = "blue"
})





tambah.addEventListener("click", () => {
    nilai++;
    angka.textContent = nilai;
})

kurang.addEventListener("click", () => {
    nilai--;
    angka.textContent = nilai;
})





