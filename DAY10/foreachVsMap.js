
//foreach function

let fruits =["Apple", "Mango", "Banana", "Muskmelon"]
// fruits.forEach(printfruit)

// function printfruit(element, index, array){
//  console.log(element, index, array);
// }

// //Map Function 

// fruits.map(function(elementnew, index, array){
//     console.log(elementnew, index, array);
    
// })


let newArr = fruits.forEach((element1) => {
    return element1;
});
console.log(newArr);


//map
let newArr1 = fruits.map((element1)=>{
    return {fruit: element1}

});
console.log(newArr1);


//changing methods or mutating methods

let Arr1 = fruits.map(celement => celement.toUpperCase()) .sort() .fill("123")
console.log(Arr1);


//condition based statement
//map
let arrNew = fruits.map((cEle) => {return cEle =="Apple"})
console.log(arrNew);

// //foreach
fruits.forEach(val=> console.log(val=="Apple"))

// //Filter 
let numbers =[10,20,30,40,50]

let result = numbers.filter((num) =>{
    return num<20;
});
console.log(result);

let employees =[
    {empName: "Santhi", empSalary: 100000},
    {empName: "Deepika", empSalary: 115000},
    {empName: "Dhivya", empSalary: 1300000}
]
let filterData = employees.filter(val => val.empSalary>1200000);
console.log(filterData);

// employees.filter(val=> console.log(val))


//find method
