function getUserDetails(id){

}

function getUserID(fn){
    setTimeout(()=>{
        id=1;
        fn(id);
    },1000);4
}

getUserID(getUserDetails);