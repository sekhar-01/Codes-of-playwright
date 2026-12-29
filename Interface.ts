interface emp{
    name:string,
    age:number,

}

interface stu{
    studName:string;
    roll:number;
}

class showdetails implements emp,stu{
    
    name="ram";
    age= 14;

    studName = "ramya";
    roll= 19;

    show(){
        
        console.log("hello ")
    }
    
}

let show = new showdetails();
show.show()
console.log(show.name)
console.log(show.roll)



//abstract class

abstract class demo{
    name:string = "Dog";

    click():void{}

    test(){
        console.log("hey it me in the demo class")
    }

}

class demo2 extends demo{

    click(): void {
        console.log("welcome to Demo2")
    }
}

let check = new demo2();
check.test()
