let n=153;
let sum=0;
let len=String(n).length;
let temp=n;

while(n>0){
let q=n%10;
sum=sum+q**len;
n=Math.floor(n/10);
}

if(sum==temp){
console.log("Armstrong");
}
else{
console.log("Not Armstrong");
}