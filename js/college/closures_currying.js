function a(x){
    return function b(y){
        return function c(z){
            return x+y+z;
        }
    }
}

console.log(a("r"));
console.log(a(5)(6));
console.log(a("r")(4)("m"));
console.log(a(5)(6)(8));
console.log(a);