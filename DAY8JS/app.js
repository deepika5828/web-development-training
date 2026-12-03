//CONDITIONAL STATEMENT 

//if -statement
/* if(condition){
}; */

// let age=20;
// if (age >=18){
//     console.log("Eligible to Vote");
// }

// //If-else
// let age1 =25;
// if (age1>=30){
//     console.log("She is eligible to Vote");
// } else{
//     console.log("She is Not eligible to Vote")
// }


// //if-else if-else 
// let marks=98
// if (marks>=90){
//     console.log("Grade A");
// } 
// else if (marks>=75){
//     console.log("Grade B");
// }
// else if(marks>=50){
//     console.log("Grade C");
// }else{
//     console.log("Fail");
// }


// //switch case

// let trafficLight ="yellow";

// switch (trafficLight){
//     case "red":console.log("Stop");
//     break;
//     case "yellow":console.log("Slow Down");
//     break;
//     case "green":console.log("Go");
//     break;
//     default:console.log("pay fine");
//     break;
// }

// //Looping
// //for loop
// for (i=1; i<=10; i++){
//     if(i%2 !==0){
//     console.log(i);
// }
// }

// //while loop
// let value= 10;

// while (val>=1){
//     console.log(val);
//     val++;
// }

// //do while
// let num2=21;

// do{
//     console.log(num2);
//     num2++
// }
// while(num2<=20);


// //continue 
// for (i=1; i<=20; i++){
//     if(i%2 === 0){
//      if (i===10){
//     break;
// }   
// console.log(i);

//     }
// }



//function
// let person1 = {
//     age: 10,
//     Name: "Deepi",
//     Dept: "MCA"
// }
// function printUserName( uName = "Renu" , uAge=28){
//    // console.log("Hello Everyone" , person1.age,person1.Name , person1.Dept);
//    if(uAge>25){
//    console.log(`Hi ${uName} , Your Age is ${uAge}`);
// }
// }
// printUserName("Deepika" , 24)
// printUserName("Saravanan" , 22)
// printUserName("Santhiya")
// printUserName()


//Return Type
// function findArea(l, b){
    
//     return l*b
//     }
//     let newVal = findArea(10 , 25)
//    console.log(findArea(100, 10) , newVal); 


//Return type
   function findArea(l, b){
    let condition = false
    if (condition){
        return l*b
    }
    else{

        return null
    }
    }
    let newVal1 = findArea(10 , 25)
   console.log(findArea(100, 10) , newVal1); 


   //Return Type
   function cubic(num){
        return num**2
   }

   let newVal3 = cubic(5)
   console.log (newVal3);


   //Non Return Type------


   //Scopes 

   