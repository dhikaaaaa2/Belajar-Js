//ambil elemen
const teks = document.querySelector('#teks')
const kotak = document.querySelector('#kotak')
const btnUbahteks = document.querySelector('#btnUbahTeks')
const btnUbahWarna = document.querySelector('#btnUbahWarna')
const btnSembunyikanKotak = document.querySelector('#btnSembunyikanKotak')
const btnTampilkanKotak = document.querySelector('#btnTampilkanKotak')
const btnHapusTeks = document.querySelector('#btnHapusTeks')

function mengubahTeks() {
    teks.textContent = 'sudah berubah'
}

function mengubahWarna() {
    const ColorRandom = '#' + Math.floor(Math.random() * 16777215).toString(16)
    kotak.style.background = ColorRandom
}

function sembunyikan() {
    kotak.style.display = 'none'
}

function tampilkan() {
    kotak.style.display = 'block'
}

function hapusteks() {
    teks.textContent = ''
}

btnUbahTeks.addEventListener('click', mengubahTeks)
btnUbahWarna.addEventListener('click', mengubahWarna)
btnSembunyikanKotak.addEventListene('click', sembunyikan)
btnTampilkanKotak.addEventListene('click', tampilkan)
btnHapusTeks.addEventListene('click', hapusteks)