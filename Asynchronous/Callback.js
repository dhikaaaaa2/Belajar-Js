function p1 () {
    console.log("p1 done")
}
function p2 () {
    setTimeout(function() {
        console.log("p2 done")
    })
}
function p3 (){
        console.log("p3 done")
}
function p4 () {
    console.log("p4 done")
}
function p5(){
    setTimeout(function(){
        console.log("p5 done")
    })
}
p1()
p2()
p3()
p4()
p5()