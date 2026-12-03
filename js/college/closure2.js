function outer() {
    let counter = 0;

    function incresement() {
        counter++;
        console.log(counter);
    }

    return incresement;
}

const count = outer();

count();
count();
count();
count();
count();