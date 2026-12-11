let input = document.querySelector("input")
function addValue(elementval){
    input.value +=elementval
}

function clearval(){
    input.value = ""
}
function deletechar(){
    input.value = input.value.slice(0,input.value.length-1)
}

function evaluateval(){
input.value = eval(input.value) //eval--method for math operations
}