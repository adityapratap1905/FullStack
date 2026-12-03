function abc() {
    console.log(obj.name);
}

var obj = {
    name: "Ayush",
    show: abc
};

obj.show();

for(let key in obj) {
    console.log(key, obj[key]);
}