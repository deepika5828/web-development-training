
// let employee={
//     eName: "Santhi",
//     eSalary: 40000,
// introYourself: function(a,b){
// console.log(a+b);
// }
// }
// console.log(employee.eName);
// employee.introYourself();

// let employee={
//     eName: "Santhi",
//     eSalary: 40000,
// introYourself: function(a,b){
// console.log(a+b);
// }
// }
// console.log(employee.eName);
// employee.introYourself(10,20);

//call method

let person= {
    pId: "UQI123",
    pName :"Deepika",
    pName1:"santhi",
    Page: 23,
    introYourself1 : function(a,b){
        console.log(this.pName + " "+  this.pName1 + (a+b));
    }

}
//person.introYourself1()
person.introYourself1(person, 10, 20)

//callByValue

let x=10;
let y=x;

x=20;

console.log(y);



// let obj={
//     name: "sasikumar"
// }
// let arr1= [1,2,3]
// obj1 =obj

// obj1.name="murugesh"

// console.log(obj, obj1); //memory address same so o/p same 




//deep_sallow
//deep copy

let a=10;
let b=a;

a=30;
console.log(a,b) //it give the o/p what memory stores..


let obj1={
    name1:"Santhi",
    name2: "Developer"

}
let obj2 ={...obj1}
obj2.name ="Dharshini"
console.log(obj1,obj2);


//shallow
// let person1 ={
//     name: "Shalini",
//     role:"full-stack",
//     Hobbies: {
//         cricket:"t20 player",
//         football:"20 mins"
//     }
// }
// let person2 ={...person1}
// person2.role= "video editior"
// console.log(person1, person2);

// let person3 =JSON.stringify(person) //to convert the normal obj to stringify 

// let newObj = JSON.parse(person) //to chnage stringify to normal obj

 //for Array-shallow copy
 let arr = [1,2,3,[4,5,6,7]]
 let arr1=[...arr]
arr[0] ="one"
arr[3][0]="four"


let arrNew =JSON.parse (JSON.stringify(arr))

 console.log(arr,arr1);
console.log(arrNew)
