let person={
    pName: "Santhi",
    Page: 35
}

console.log(person);


//object.create

let newObj = Object.create(person)

console.log(newObj.__proto__);
console.log(newObj.Page);


//object.assign

//object.entries

let employee ={
    eName:"Kesav",
    age: 40
}
let arr1 = Object.entries(employee)
console.log(arr1);

//object.fromentries
let normObj = Object.fromEntries(arr1)
console.log(normObj);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            

