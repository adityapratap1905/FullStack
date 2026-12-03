let promise1 =new Promise((resolve, reject)=>{
    return resolve(1);
});
let promise2=Promise.resolve(45);
let promise3 =4;
Promise.all([promise1, promise2, promise3]).then(res=>{
    console.log(res);
}).catch(err=>{
    console.log(err);
}).finally(()=>{
    console.log("finally");
})