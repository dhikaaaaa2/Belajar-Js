function nilaiMax(ArrayAngka) {
    var Max = ArrayAngka[0];
    var Min = ArrayAngka[0];

    for (var i = 0; i < ArrayAngka.length; i++){
        if(Max < ArrayAngka[i]){
            Max = ArrayAngka[i];
        }
        if(Min > ArrayAngka[i]){
            Min = ArrayAngka[i];
        }                        

    }
    return {
        Max : Max,
        Min : Min,
    }
}

console.log(nilaiMax([10,9,18,23,1,3]))