// //parent
// function traversingParent(){
// let getparent = document.querySelector(".child1")

// console.log(getparent.parentElement);
// console.log(getparent.parentNode);
// }

// //Node --- element Node, Text Node, attribute node, document(root)


// //child
// function selectchild(){
//     let getchild = document.querySelector(".parent")

//     console.log(getchild.childElementCount);
//     console.log(getchild.childNodes); //without giving the content inside the tag ...it will work
//     console.log(getchild.children);
//     console.log(getchild.firstChild);
//     console.log(getchild.firstElementChild);
//     console.log(getchild.lastChild);
//     console.log(getchild.lastElementChild);


// }
// selectchild()

//siblings

function selectSiblings(){
    let sibling = document.querySelector(".child1")
    console.log(sibling.nextSibling);   
    console.log(sibling.nextElementSibling);
    console.log(sibling.previousSibling);
    console.log(sibling.previousElementSibling);

}
selectSiblings()