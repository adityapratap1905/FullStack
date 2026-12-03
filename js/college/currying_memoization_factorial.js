
function fact(fn) {
    let obj = {};

    return function(x) {
        let key = `${x}`;

        if (obj.hasOwnProperty(key)) {
            console.log("From cache");
            return obj[key];
        }

        let res = fn(x);
        obj[key] = res;

        return res;
    };
}

let myFactFn;

myFactFn = fact((a) => {
    if (a === 0 || a === 1) {
        return 1;
    }

    return a * myFactFn(a - 1);
});

console.log(myFactFn(5));
console.log(myFactFn(7));
