
//method override

class name1 {

     add(){
        console.log("This is first class method");
     }
}

class name2 extends name1 {
    add(){
        console.log("This is second class method");
    }
}

class name3 extends name2 {
    add(){
        console.log("This is third class method");
    }
}

let show1 = new name3();
show1.add();



//metghod overload
class name4 {

    add(a:number, b:number):number;
    add(a:string, b:string):string;

    add(a:any, b:any):any{
       console.log(`The sum is ${a+b}`)
            
    }
}
let show2 = new name4();
show2.add(10, 20);


function test(){
    
    let check:string = "Hello";

    setTimeout(()=>{console.log(check)}, 10000)
}

let show3 = test();


