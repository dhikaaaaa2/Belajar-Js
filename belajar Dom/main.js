// document.title = 'andhika'
// const body =  document.body


// const h1 = document.createElement('h1')
// h1. innerText = ' ini h1 '

// const namaSaya = document.createElement('p')
// namaSaya.innerHTML = ' dhika '

// const namaKamu = document.createElement('h2')
// namaKamu.innerText = ' ini h2 '


// body.append(h1)
// body.append(namaSaya)
// body.append(namaKamu)


// document.writeln("andhika"); 
// document.writeln("<br>");
// document.writeln("putra");
// document.writeln("<br>");

// document.writeln("umur 18");
// document.writeln("<br>");
// document.writeln("bekasi");

// document.writeln("<textarea cols='200' rows='20'>");
// document.writeln("andhika putra zatmiko");
// document.writeln("universitas gunadarma");

// document.writeln("informatika");
// document.writeln("</textarea>")

function tampilkanNama() {
    let nama = document.getElementById("nama").value;
    document.getElementById("hasil").innerHTML = "Halo " + nama;
    alert("nama")
}
