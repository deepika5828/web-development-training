let newpromise = new Promise((fullfilled, failure)=>{
    let datarecieved =true;
    if(datarecieved){
        fullfilled("Data Fetched Successfully")
    }
    else{
        failure("Data not found ")
    }
})
console.log()

// async function executefunction(){
// try{
// let message = await newpromise;
// console.log(message);
// }

// catch(error){
//     console.log(error);
// }

// finally{
//     console.log("End");
// }
// }
// executefunction()


// console.log("Last");

//add one more msg inside try instead of promise 

async function executefunction(){
try{
let message = await newpromise;
let newmessage =await newpromise;
console.log(`Next Message: ${newmessage}`);
console.log(message);
}

catch(error){
    console.log(error);
}

finally{
    console.log("End");
}
}
executefunction()


console.log("Last");

