// import {logInPage as newperson1} from "./logInPage.mjs";
// import newPerson from "./signUpPage.mjs";

// function application(){
// // console.log(signUpPage);
// // console.log(logInpage); ///it throws reference error only ..do we should import first
// console.log(newperson1);
// console.log(newPerson);
// }
// application()  


import {newData, loginInfo} from "./logInPage.mjs"
import signupInfo from "./signUpPage.mjs"

function application(){
 console.log(newData);
 loginInfo()
 signupInfo()

}
application()