// function f1(){
//     console.log("First")
// }
// function f2(){
//     console.log("second");
// }
// function f3(){
//     console.log("Third");
// }

// f1();
// f2();
// f3();    //Synchronous function


function f1(){
    console.log("First")
}
function f2(){
    console.log("second");
}
function f3(){
    console.log("Third");
}

f1();
setTimeout(f2,2000)
f3();