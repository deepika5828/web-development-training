

//Array
let flavours =["Venilla", "Stawberry", "Butterscorth", "chocolate"]

console.log(flavours[1]);
console.log(flavours[2]);
console.log(flavours[3]);
console.log(flavours[0]);

//for lenght :
console.log (flavours.length);
console.log (flavours.length-1);
console.log (flavours[flavours.length-3]);

//Array to types to create the array --1)Literal 2)Array constructor

//1)literal
let sample = [1, true, "deepi" , undefined, {id:1}]

//array constructor

let newArray = new Array();
newArray[0] = "first val"
newArray[1]= "Second Val"
newArray [2] ="Third val"


console.log(newArray);
console.log(newArray[2]);
console.log(newArray.length);


//Dense Array & Sparse array 
//Dense array (contigous memory )---arrange the values properly
let densearray =[1,2,3,4] //1004, 1008, 1016, 1020 --calculate properly using formula --baseAdress+ (index* size)
console.log(densearray)

 //Sparse Array --hash table or hash map
let sparseArray = [10,,30,,50] //empty is sparse array  
console.log(sparseArray)



//object 
let useprofile ={
    userName : "Sowmiya",
    Age: 29,
    haircolor: "reddish brown",
    eyecolour: "brown",
    eat : function(){
        console.log("I am going to eat mango");
    }
}
console.log(useprofile.Age, useprofile.haircolor, useprofile.eyecolour);


//Shorthand property

// let uName = "Deepi"
// let age = 35

// let person ={
//     uName,
//     age    

// }
// console.log(person.uName, person.age);


//if we want to add dynamic property use []
let dynamicprop ="employeeId"
let uName = "Deepi"
let age = 35

let person ={
    uName,
    age,
    [dynamicprop]: "ID10001"    

}
console.log(person)
console.log(person.uName, person.age , person[dynamicprop]);

