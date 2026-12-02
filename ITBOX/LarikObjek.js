var items = [
    ["asus", "laptop", 230000],
    ["loq", "laptop", 150000],
    ["axio", "laptop", 50000]                    
]

function items (array){  
    var result = [];
    var tempobjek = {};

    for (var i = 0; i < array.length; i++){
        tempobjek.merk = array[i][0];
        tempobjek.type = array[i][1];
        tempobjek.harga = array[i][2];

        result.push(tempobjek);
        tempobjek = {};
    }
    return result;
}

// function belajar() {
// }

// const belajar = () => {
    
// }