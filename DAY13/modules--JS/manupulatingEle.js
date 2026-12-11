function manupulateElement(){
let newListElement = document.createElement("li")
let input = document.querySelector("input")


newListElement.innerText =input.value

let orderList =document.querySelector("ol")

//newListElement.innerText ="<a>Link</a>Item-4"
//newListElement.innerHTML ="<a>Link</a>Item-5"
//newListElement.textContent ="<a>Link</a>Item-5"

//console.log(newListElement);
//orderList.append(newListElement)
//orderList.append("Text Node", newListElement) //both text and element node
//orderList.appendChild( newListElement) //not accepted text node

// orderList.insertBefore(newListElement, orderList.children[2])
// orderList.replaceChild(newListElement, orderList.children[1])

// orderList.removeChild(newListElement, orderList.children[0])
//orderList.remove() //it remove all children at a time
//newListElement.style.color =" green"


//orderList.prepend(newListElement) //accept both text node and element node

orderList.appendChild( newListElement) //not accepted text node
// newListElement.style.boxShadow = "3px 3px 3px black";

newListElement.style.textShadow = "8px 10px 1px yellow";  //textshadow

//These are all called Dynamic Cascading 


}


