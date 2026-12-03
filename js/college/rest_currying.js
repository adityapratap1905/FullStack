function add(x, y, z) {
    return x + y + z;
}

function curryConverter(fn) {
    return function curried(...args) {

        if (args.length >= fn.length) {
            return fn(...args);
        }

        return function (...nextArgs) {
            return curried(...args, ...nextArgs);
        };
    };
}

const res = curryConverter(add);

console.log(res(5)(6)(8)); 
console.log(res(5, 6)(8));
console.log(res(5)(6, 8));
console.log(res(5, 6, 8));