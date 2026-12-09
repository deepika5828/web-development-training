fetch("https://jsonplaceholder.typicode.com/users/cdsaf")
.then((response)=>{
    if (!response.ok){
        throw new Error("Data Not Found")
    }
    else{
    return response.json()
    }
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
console.log(error.message);
})


async function fetchData() {
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users")
        if(!response.ok){
            throw new Error("Data Not Found")
        }
        let data = await response.json()
                                                    //or else{ let data = await response.json(), console.log(data);}
        console.log(data);

    }    
    catch (error){
        console.log(error.message);
    }
}