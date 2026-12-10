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
orderList.append("Text Node", newListElement) //both text and element node
orderList.appendChild( newListElement) //not accepted text node
}
