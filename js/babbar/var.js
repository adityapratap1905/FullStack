function abc() {
    console.log(obj.name);
}

var obj = {
    name: "Ayush",
    show: abc
};

obj.show();