let button1 = document.getElementById ("listner")
let button2 = document.getElementById("handler")

button1.addEventListener("click", function(){
    // alert("Button Clicked!")
    console.log("Button Clicked!");
})
button1.addEventListener("click", function(){
console.log("Button Clicked second time!")

})



button2.onclick=function(){
    console.log("First handler");
}

button2.onclick=function(){
    console.log("second handler");
}


function firsthandler(){
console.log("first Handler")
}


function secondhandler(){
console.log("Second Handler")
}

//images
let image = document.querySelector("img")
let para =document.querySelector("p")
image.addEventListener("mouseover",function(){
    image.src="nature-2.jpeg" 
    para.innerText ="I am a moon nature"
})

image.addEventListener("mouseout",function(){
    image.src="nature-1.jpeg"
    para.innerText = "I am a Nature mountain "
    
})