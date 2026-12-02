function hay (nama, callback) {
    console.log("haloo" + nama)
    callback()
}

function selesai (){
    console.log("proses selesai")
}

hay("dhika", selesai)