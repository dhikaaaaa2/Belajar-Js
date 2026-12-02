const nama = document.getElementById('nama')
const kirim = document.getElementById('kirim')
const hasil = document.getElementById('hasil')

kirim.addEventListener("click", () => {
    hasil.textContent = "haiii" + nama.value;
})