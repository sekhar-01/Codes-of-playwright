let user_name = "John Doe";
console.log(`Hello Mr.${user_name}, Welcom to india`);

let age:number = 24;
console.log(`Your age is ${age}`);

let users_List:{name:string, age:number, country:string} = {"name":"John Doe", "age":24, "country":"India"};
console.log(`${users_List.name}`, `${users_List.age}`)

let data_list:{name:string, dept:string, exp:number} = {"name":"ram", "dept":"IT", "exp":6};
console.log(`My name is ${data_list.name}. I am working in ${data_list.dept} and having ${data_list.exp} years of experience.`);

let names:string = "  rAmEsH ";
console.log(names.trim().toUpperCase());

const age1:number = 24;

try{
    if(age1 >= 18){
        console.log("You are eligible for voting");
    }
    else{
        console.log("You are not eligible for voting");
    }
}catch(error){
    console.log("Error occurred: ", error);
}

let value:number = 10;
value +=5;
console.log(`The value is ${value}`);

let balance: number = 5000;
let withdrawAmount: number = 7000;

try {

    if (withdrawAmount <= balance) {
        console.log("Withdrawal successful");
    } else {
        throw new Error("Insufficient balance");
    }

} catch (error) {

    console.log("Catch Output: Your account has insufficient balance");

}


let my_Sal :number = 90000;
let your_Sal :number = 600000;

try{
if(my_Sal > your_Sal){
    console.log("My salary is higher than yours");
}else{
    throw new Error("My salary is lower than yours");
}
}catch(error){
  console.log(Error );
}


let a = "name";
var b = "age";
const c = "country";
try{
    let check:string = "testing";
    if(c === "country"){
        console.log("This is name");
    }else{
        throw new Error("This is not name");
    }
}catch(error){
    console.log("Error occurred: ", error);
}





