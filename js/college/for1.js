for(let i=0;i<5;i++){
    console.log(i);
}

// console.log(i); showing error because i is local only run in for loop

for(var j=5;j<10;j++){
    console.log(j);
}

console.log(j);

let a=true;
console.log(a, typeof a);
 a=1;
console.log(a, typeof a);