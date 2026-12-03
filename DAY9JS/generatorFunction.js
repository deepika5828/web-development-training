//Gernerator Function--use * symbol ..and use yeild in this genfun

// function* generatorfunction(){
// yield "Hello Team"
// yield "Hello Deepi"
// yield "Hello Renuka"
// }
// let newgenarator = generatorfunction();

// console.log(newgenarator.next());
// console.log("I am Going to run next statement");
// console.log(newgenarator.next());
// console.log(newgenarator.next());
// console.log(newgenarator.next());

//when return statement reached it complete the exection ...when true is comes in o/p it complete the exection


// function* generatorfunction(){
// yield "Hello Team"
// yield "Hello Deepi"
// yield "Hello Renuka"
// return "End exection"
// }
// let newgenarator = generatorfunction();

// console.log(newgenarator.next());
// console.log("I am Going to run next statement");
// console.log(newgenarator.next());
// console.log(newgenarator.next());
// console.log(newgenarator.next());


function* url() {
yield "https://"
yield "www.w3schools.com//"
yield "https:linkedin.com/"
}
let origin = url()

console.log(origin.next().value);
console.log(origin.next().value);
console.log(origin.next().value);
console.log(origin.next().value);
//it takes the return statement defaultly and give o/p : undefined and true 