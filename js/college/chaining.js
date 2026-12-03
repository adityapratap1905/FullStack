let obj={
    name:"abcd",
    location:{
        street:"NH-1",
        city:"Mathura"
    }
};

obj.location.state??="UP";
console.log(obj.location.city);//Chaining means accessing multiple properties or methods one after another using
console.log(obj.location.state);
console.log(obj.location?.state); //optional chaining Optional chaining is used when you are not sure whether a property exists.
console.log(obj);