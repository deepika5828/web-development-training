let str = "50";
let num = 100;
console.log( str + num);
console.log((typeof str));

//string 
console.log("Hi" + true);
console.log("HI" + undefined);
console.log("Hi" + [1,2]);
console.log("hi" +{});
//string + anything =string

//Number
console.log(10 + true); //num+ boolean--- convert the true value =1, false=0
console.log(10 + undefined);
console.log(10 + null);
console.log(10 + [1,2]);
console.log(typeof(10 + [1]));
console.log(10+{});
console.log(10 + ``);//10

//Boolean
console.log (true + undefined); //NaN
console.log (true + null); //1
console.log(true + [1,2]);
console.log(true + {});

console.log(10 == `10`) //true
console.log(10 - `2`); //8
console.log(10 - `abc`); //NaN
console.log(10 - ``)//10

//Explicit conversion
console.log(10 + `10`)
console.log(10 + Number(`10`)); //20

console.log(Boolean(undefined));
console.log(Boolean(null));
console.log(Boolean([1]));
console.log(Boolean({}));
console.log(Boolean(Infinity));
console.log(Boolean(-Infinity));
console.log(Boolean ( NaN));

