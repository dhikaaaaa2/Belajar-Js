// let usia = 10;

// switch (usia){
//     case 5:
//         console.log("kecil");
//         break;
//     case 10:
//         console.log("sedang");
//         break;
//     case 15:
//         console.log("lumayan");
//         break;
//     case 20:
//         console.log("besar");
//         break;
//     default:
//         console.log("salkir")
    
// }



let hari = new Date().getDay(); 
let namaHari;

switch (hari) {
  case 0:
    namaHari = "Minggu";
    break; 
  case 1:
    namaHari = "Senin";
    break;
  case 2:
    namaHari = "Selasa";
    break;
  case 3:
    namaHari = "Rabu";
    break;
  case 4:
    namaHari = "kamis";
    break;
  case 5:
    namaHari = "Jumat";
    break;
  case 6:
    namaHari = "Sabtu";
    break;
  default:
    namaHari = "Hari tidak valid";
}

console.log(`Hari ini adalah ${namaHari}`);

