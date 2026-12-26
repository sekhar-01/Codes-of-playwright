class building{
    name:string;

    constructor(name:string){
        this.name = name;
    }

    buildName(){
        console.log(`Building name is ${this.name}`);
    }

}

class flat extends building{
    flatNumber:number;

    constructor(flatNumber:number, name:string){

        super(name);// calling parent class constructor
        this.flatNumber = flatNumber;
    }

    flatName(){
        console.log(`Flat number is ${this.flatNumber} & Building name is ${this.name}`);
    }

}

let shows = new flat(101, "Sunshine Residency");

shows.flatName();