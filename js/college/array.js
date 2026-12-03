let arr=[1,2,3,4,5,"aditya",null,true];
console.log(arr);
console.log(arr[1]);
console.log(arr[2]);

//Map
let nArr= arr.map(n=>n*n*n);
console.log("Map:",nArr);

//Filter
nArr =arr.filter(n=>n>3);
console.log("Filter:",nArr);

//Find
let ele= arr.find(n=>n>3);
console.log("Find:",ele);

//Reduce
let total = arr.reduce((sum, n) => sum + n, 0);
console.log("Total:", total);
