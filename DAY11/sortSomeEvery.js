let arr= [10,30,6,60,2,45]

let newArr = arr.sort((a,b)=>{return a-b})
console.log(newArr);

//some & every 
let arr1= [1,2,3,4,5]

let value= arr1.some((ele,ind, arr)=>{
    return ele%2 ==0

})                                                                                                                             
let value1= arr1.every((ele, ind, arr) =>{
    return ele%2 ==0
})
console.log(value, value1);

//reduce
let arrNew= [10,2,3,4,5]

let totalVal=0;

for (let i=0; i< arrNew.length;i++){
    totalVal=totalVal+arrNew[i]
}
console.log(totalVal);

//accumulator..

let totalVal1 =arr.reduce((acc, cElement, index, array )=>{return(acc+cElement)},0)
console.log(totalVal1);

//1st =>acc+cEle =0+10 =10
//2nd =>10+2 =12
//3rd=> 12+3 =15


const products = [
{ id: 1, name: "Hero Sprint 26T", category: "Cycles", price: 8499, stock: 12 },
{ id: 2, name: "Btwin Rockrider", category: "Cycles", price: 18999, stock: 3 },
{ id: 3, name: "Firefox Road", category: "Cycles", price: 24500, stock: 7 },
{ id: 4, name: "EMotorad E-bike", category: "Cycles", price: 34999, stock: 2 },
{ id: 5, name: "Kids Champ 16", category: "Kids", price: 5299, stock: 9 },
{ id: 6, name: "Cycling Helmet", category: "Accessories", price: 1199, stock: 20 },
{ id: 7, name: "Cable Lock", category: "Accessories", price: 449, stock: 4 },
{ id: 8, name: "LED Light Set", category: "Accessories", price: 699, stock: 15 },
{ id: 9, name: "Water Bottle", category: "Accessories", price: 299, stock: 1 },
{ id: 10, name: "Kids Balance Bike",category: "Kids", price: 3999, stock: 6 }
];
 
let calctotalSal=products.reduce((acc, cElement)=>{return acc + cElement.stock * cElement.price},0)
console.log(calctotalSal);