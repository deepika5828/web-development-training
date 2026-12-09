// let newPromise = new Promise((resolve, reject) => {
// let datarecieved = true;
// if(datarecieved){
//     resolve("Data Received")
// }
// else{
//     reject("Data not received")
// }
// })
// // newPromise.then(console.log).catch(console.log)
// //or
// newPromise.then((message)=>{
//     console.log("Success:" +message);
// })
// .catch((error)=>{
//     console.log("failer:" + error);
// })
// .finally(()=>{
//     console.log("End")
// })




function fetchprofile(SuccessCallBack, errorCallBack ){
    let datarecieved = true;

if(datarecieved){
    SuccessCallBack("Data Received")
}
else{
    errorCallBack("Data Not Received")
}
}
fetchprofile(
(message)=>{
    console.log(message);
},
(error)=>{
    console.log(error);
})