const nama_murid = [
    {
        users : 1,
        nama : "dhika",
        jurusan : "informatika",
        ipk : 3.7,
        umur : 20,
        punya_uang : 2000
    },
    {
        users : 2,
        nama : "put",
        jurusan : "informatika",
        ipk : 3.8,
        umur : 21,
        punya_uang : 3000
    },
    {
        users : 3,
        nama : "dik",
        jurusan : "informatika",
        ipk : 4.0,
        umur : 22,
        punya_uang : 5000
    },
    {
        users : 4,
        nama : "diks",
        jurusan : "informatika",
        ipk : 3.5,
        umur : 23,
        punya_uang : 10000
    }
];

const belajarMap = nama_murid.map((nama_murid) => {
    return nama_murid.users;
});
console.log(belajarMap) //map untuk mengambil elemen

const ambil_jurusan = nama_murid.map(jurusann => jurusann.nama);
console.log(ambil_jurusan)

const belajarFilter = nama_murid.filter(p => p.umur > 21);
console.log(belajarFilter)//filter untuk mengurangi

const belajarReduce = nama_murid.reduce((sum, a) => sum + a.umur , 0);
console.log(belajarReduce)//menggabungkan nilai

const menghitungNilai = nama_murid.reduce((sum,a) => sum + a.punya_uang , 0);
console.log(menghitungNilai)


const mencariData = nama_murid.find((mencariData) => {return mencariData.users === 2})
console.log(mencariData)//find untuk mencari 1 elemen array


const mencariData2 = nama_murid.find((mencariData2) => {return mencariData2.users === 3})
console.log(mencariData2)

nama_murid.forEach((nama_muridd) => {
    console.log(nama_muridd.punya_uang)//foreach untuk menjalankan semua data
})