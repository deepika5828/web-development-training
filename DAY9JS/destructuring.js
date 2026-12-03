//old method

// let arr=[10,20,30,40]
// let firstval = arr[0]
// console.log(firstval)

//new ES6 method
// let arr=[10,20,30,40]
// // let firstval = arr[0]
// //let [a,b,c,d] = arr
// let [a,,,d] =arr

// console.log(arr[3]);
// console.log(a,d);


//array methods 
// let arr =[10,20,30,40]

// arr.pop()
// console.log(arr);

let arr =[10,20,30,40]

let newpoped = arr.pop()
console.log(newpoped, arr);
arr.push(300, 400, 500, 600) //push 
console.log(arr)

//shift arr.shift----remove first element

let newval = [20,30,40,50,60,70]
let newarr1 = newval.slice ()
newval[2] = 35

let newarr2 = newval.slice(4,6)
let newarr3 = newval.slice(1,4) //means it give 1 index to 4th index. (start , end)
console.log(newarr1,newarr2, newarr3 );


//flat method

let newarr =[1,2,[4,5,3],6,[9,2,4]];
let result = newarr.flat(Infinity);
console.log(result);

//fill()

let arr5= [10,20,30 ,40];
arr5.fill(150)

console.log(arr5);


//convert to string

let number = [1,4,6,3,2,7,8,9,111,345,262,32,21,56,35,74,88,109]
number.sort()
console.log(number)



//reverse
//include


//join method
let fruits = ["Apple", "Banana", "Mango"];

console.log(fruits.join(" "));

//indeof
let fruit = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruit.indexOf("Banana"));

