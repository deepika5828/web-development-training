// //Iteration 

// let arr = [10,20,30,40]

// for (let i=0; i<arr.length; i++){
//     console.log(arr[i]);

// // }


// // //string
// let str ="Deepika" //in str it take the charcters seprately 

// for (let i=0; i<str.length; i++ ){
//     console.log(str[i]);
// }

// //for of loop ---for array
// let arr1 = [10,100,1000, 10000]

// for (let val of arr){
//     console.log(val);
// }

// //  //for of loop --for string 

//  let str1 = "Javascript"

//  for (let char of str1){
//     console.log(str1);
//  }

//  //for of in generative function :
//  function* genfunction(){
//     yield 1
//     yield 2
//     yield 3
//  }


//  let iterator = genfunction()

//  for (let val of iterator){
//     console.log(val);
//  }


// //for in -- iterate the object


// let person2 = { 
//     uName : "Devika",
//     hobbies :["vollyball", "handball", "books reading", "chess"],
//     familydetails: {
//         totalmember : 5,
//         sibilings : ["a", "b", "c"]
//     },
// // Walk(){
// //     console.log("I am going to home");
// // }
// }
// for (let key in person2){
//     console.log(person2[key]);
// }

// //array string iteration in for in :

// let str2 = "ECMA script"

// for (let key in str){
//     //console.log(key + 1)
//     console.log(str[key]+1);
// }


// //spread Array 
// let hobbies= ["cricket", "handball", "tenies"]
// let hobbies1=["Vollyball", "reader", "writer"]

// let newArr = [...hobbies , ...hobbies1] ///merge both hobbies and hobies1
// hobbies[2] = "BasketBall"

// let newArr1 =[...newArr, "Koko", "Videoediting"]
// console.log(newArr , hobbies);

//object
//spread operator
let empdetails={
empId : "ID0123",
empName: "Sam",
empRole: "React Js"
}
let team1 ={...empdetails ,empId:"ID0124", empdesig: "full-stack", empsalary:20000}
console.log(team1);


//rest operator ---rest parameter when we used in function:

function restparams(a,b,...arr){  //here after ...arr no values accpted
console.log(a,b,arr)
}
restparams(1,2,3,4,5,6,7)