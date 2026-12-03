let a= new Promise((reslove,reject)=>{
    setTimeout(()=>{
        return reslove(1);
    },1000);
});
a.then(res=>{
    console.log(res);
}).catch(err=>{
    console.log(err);
}).finally(()=>{
    console.log("finally");
});