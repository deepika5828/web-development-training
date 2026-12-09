//console.log(document.body);

let heading = document.getElementsByTagName("h1")

console.log(heading);


let para = document.getElementsByClassName("para") //elements--it selects multiple classes
console.log(para)

let newPara = document.getElementById("uniq-para")
console.log(newPara);

let nameAttri = document.getElementsByName("input-1")
console.log(nameAttri);

//queryselector
let selectnew = document.querySelector(".para")
console.log(selectnew);
 
//queryselector -able to select multiple elements
// let selectnew1 = document.querySelectorAll("h1" )
let selectnew1 = document.querySelectorAll(".para" );
let selectnew2 = document.querySelectorAll("#uniq-para" );
console.log(selectnew2);

//create New element

let newEle = document.createElement("h3")
console.log(newEle);

newEle.innerText = "Manupulating Phase";
console.log(newEle);

document.body.append(newEle) //for UI result


