let uName ="Javascript learning";
console.log(uName)

let lName = "Java";
let LName = "Python";

console.log(lName, LName);

let $lName ="Single Page Application";
let _lName ="Multi page Applications";
//let 01Name ="SAP"---not allowed)
let lName1 ="SAP";
console.log($lName, _lName, lName1);

//camel case
//pascal case
//under case

let newemployeeid = 10;

//camel case
let newEmployeeId = 10;
console.log(newEmployeeId)

//pascel case
let NewEmployeeId = 20;
console.log(NewEmployeeId);

//under case
let New_Employee_Id =30;
console.log(New_Employee_Id);

let new_employee_id = 35;
console.log(new_employee_id); //under case

var age = 38; //declaration and initialization
var age; //declaration
age = 40; // initialization or assigning

var age = 50; //re-delaration
age = "eighty" //re-initialize or ReAssign


console.log(age);


//let newAge=30; //declare
//newAge= 60; //initialization or assigining

let newAge=40; //it is not possible to redeclare
newAge ="fifty" //re-assigining possible

console.log(newAge);


//Not able to Re-Assign or Re-Declare
//const employeeName = "Deepika";
//console.log(employeeName);


//alert(employeeName);

//document.write(newAge);
//document.writeln(newAge);
//confirm(newAge);

//let userAge=prompt("Enter your Age")
//console.log(userAge);

let userAge;
console.error(userAge);
console.warn(userAge);

//console.clear()

//Data types:
//primitive data types

var num = 100;
console.log(num);

var num=3.25;
console.log(num); //interger

var userName1 = "Javascript"
console.log(userName1); //string
 //also give inside single quotes)

 ///Boolean
 let condition ="true";
 condition = "false"
let noValue; //undefined
let emptyValue = null  //NULl 
 console.log(condition, noValue, emptyValue);


 //Non primitive DAta types
 //Array

 let multipleUsers =["React js", "Node js", "Express js", "vue Js"]
 console.log(multipleUsers);
 console.log(multipleUsers[2]);
 console.log(multipleUsers.length)
 console.log(multipleUsers.length-1)
 console.log(multipleUsers[multipleUsers.length-1])

 //object-have behaviour and properties

 let vehicle ={
    vehicleType: "Two wheeler",
    brand : "yamaha",
    Price: 500000,
    fuelType: "Desel",
 }
console.log(vehicle);
console.log(vehicle.Price)

//operators
//Arithmetic 
//Increment
let num1 = 20;
num1 = num1+1;
console.log(num1);

let num2 =10;
num2++;
console.log(num2);

let num3 = 20;
let num4= num3++;
console.log(num3, num4);


