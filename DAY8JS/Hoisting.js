// In note

//function hoisting --named fun hoisting

// sample();

// function sample(){
//     console.log("Hello Team")
// }


//self invoke function--IIFE

// (function (){
//     console.log("Hi Team")
// })()


(function (userName , age){
    console.log("Hi Team" , userName + age)
})("Rani", 40)