function add(a, b) {
    return a + b;
}

const add1 = (a, b) => {
    return a + b;
}

const square = (n) => n ** 2;

let a = 15;
let b = 10;

console.log("Using normal function:", add(a, b));
console.log("Using arrow function:", add1(a, b));
console.log("Square:", square(a));