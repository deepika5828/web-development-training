
document.getElementById("form-validate").addEventListener('submit', function(event){
    console.log(event);
    event.preventDefault();
let userName = document.getElementById("userName").value.trim()
let email = document.getElementById("email").value.trim()
let Password = document.getElementById("Password").value.trim()
let confirmPassword = document.getElementById("confirmPassword").value.trim()

let uNameError =document.getElementById("name-error")
let emailError =document.getElementById("email-error")
let PasswordError =document.getElementById("pass-error")
let cPassError =document.getElementById("cpass-error")

let userPattern = /^[A-Za-z]+[A-Za-z]+$/;
let emailpattern = /^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/;

        if(userName ===""){
            uNameError.innerText ="*Name is Required"
        }
        else if (!userPattern.test(userName)) {
            uNameError.innerText ="Enter Your Full Name"            
        }
        else  {
            uNameError.innerText="" ;           
        }
        if (email === "") {
            emailError.innerText ="*Email is Required"
    }
        else if(!emailpattern.test(email)){
            emailError.innerText ="*Enter a valid Email"
        }

        else {
            emailError.innerText ="";
        }

        if(Password === ""){
            PasswordError.innerText ="*Password is Required"
        }
        else if(Password.length<3 || Password.length>10){
            PasswordError.innerText ="*Enter password char b/w 3 to 10"
        }
        else {
            PasswordError.innerText ="";
        }
        if(cpass-error === ""){
            cPassError.innerText ="*Confirm Password is Required"
        }
        else if(cpass-error !== Password){
            cPassError.innerText= "*Pass Not Matching"
        }
        else {
            cPassError.innerText= "";
        }
})


 