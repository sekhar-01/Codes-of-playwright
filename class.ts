class traffic_Light{

    colour1: string;
    colour2: string;
    colour3: string;

    constructor(colour1:string, colour2:string, colour3:string){
        this.colour1 = colour1;
        this.colour2 = colour2;
        this.colour3 = colour3;
    }

    //method
    start(){
        console.log(`colour is ${this.colour1} !lets go`);
    }

    ready(){
        console.log(`colour is ${this.colour2} !get ready`);
    }

    stop(){
        console.log(`colour is ${this.colour3} !stop    `);
    }
}

let show = new traffic_Light("green", "yellow", "red");
show.start();
show.ready();
show.stop();
