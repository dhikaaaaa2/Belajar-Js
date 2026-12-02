// var nama = {
//     name : "andhika",
//     ipk : 3.43,
//     mahasiswagundar : true,
// }

// console.log(nama.name);
// console.log(nama.ipk);
// console.log(nama["mahasiswagundar"]);



// function namaobjek(jenis){
//     var result = {}
//     result.jenis = jenis[0];
//     result.harga = jenis[1];
//     result.enak = jenis[2];
//     return result;
// }
// console.log(namaobjek(["jambu", 24000, true]))



// var mobil = {
//     namamobil : "porsche",
//     harga : 100000,

//     startEngine : function() {
//         console.log(mobil);
//     }
// }



// var dhika = {
//     nama : "dhika",
//     berat : 55,
//     tinggi : 155,
//     hobby : ["futsal" , "bultang" , "berenang"],

//     sebutkanhobby : function() {
//         console.log("hobby dhika");
//         for (var i = 0; i <  this.hobby.length; i++){
//             console.log(i + 1 + "." + this.hobby[i])
//         }
//     }
// }
// dhika.sebutkanhobby();


var obj = {
        name : "james",
        "is able": true,
        1 : 100
}
var kata = "kata";
console.log(obj[kata]);



// var obj = {
// name : "james",
// "is able": true,
// 1 : 100
// }
// console.log(typeof obj["1"]);

// var obj = {
// name : "james",
// "is able": true,
// 1 : 100
// }
// console.log(obj.name);

// var tes = { 1 : 100 };
// tes["1"] = tes["1"] + 5;
// console.log(tes"[1"]);

var student = {
        name : "andy",
        gpa : 3.05,

        speak(){
            console.log(this.name)
        }
    }
student.speak();

