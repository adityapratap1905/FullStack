class student{
    #r_no
    constructor (name,course){
        this.name=name;
        this.course=course;
    }

    getRollNo(){
        console.klog(this.#r_no);
    }

    setRollNo(n){
        this.#r_no=n;
    }
}

    let s= new student("Akash", "B.Tech AIML");
    s.setRollNo(1);
    console.log(s);
