
let myPromise = new Promise((resolve,reject) =>{
    let aim= 10;

    if(aim == 10){
        resolve("Promise is resolved successfully 10 is won");
    }else{
        reject("Promise is rejected because 10 is not won");
    }
})

// myPromise.then((error)=>{
//   console.log(error)
// }).catch((error)=>{
// console.log(error)
// })

//using await and async

async function testPromise(){
    try{
        let check = await myPromise;
        console.log(check)
    }catch(error){
        console.log(error)
    }
}

testPromise();



//ex2

function secondPromise(){

    return new Promise((resolve, reject)=>{
        let age = 28;
          if(age <=20){
            setTimeout(()=>{
            resolve("Promise is resolved after 5 seconds")
          },3000)
          }else{
            reject("Promise is rejected because age is greater than 20")
          }
    })
}

async function testSecondPromise(){
    try{
        let checking = await secondPromise();
        console.log(checking);
    } catch(error){
        console.log(error);
    }
}
testSecondPromise();



class promiseExample{

    user:string = "ram";

    age:number = 28;

    constructor(user:string, age:number){
            this.user = user;
            this.age= age;
    }

    // checkMethod():void {
       
    //     let check = 18 ;

    //     if(this.age > check){
    //         console.log(`The user ${this.user} age is ${this.age}, so he is eligible`)
    //     }else{
    //         console.log(`The user ${this.user} age is ${this.age}, so he is not eligible`)
    //     }
    // }


    //using async 

    async check(): Promise<string>{

       return new Promise((resolve, reject)=>{
         let eligible = 18;

        if(this.age > eligible){
            resolve(`The user ${this.user.toUpperCase()} age is ${this.age}, so he is eligible to vote for Elections`)
        }else{
            reject(`The user ${this.user.toUpperCase()} age is ${this.age}, so he is not eligible for voting. try again`)
        }
       })
    }
    
}

let res = new promiseExample('hima', 20);

res.check().then((result)=>[
    console.log(result)
]).catch((error)=>{
   console.log(error)
})



 