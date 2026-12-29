/// partial

interface child{
  name:string;
  age:number;
}

class ram implements child{

    let check:Partial<child> = {
        name="ram"
    }
}