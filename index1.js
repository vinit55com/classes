// class player{
//     score=0;
//     pause(){
//         console.log("you paused the game")
//     }
//     exit(){
//         console.log("you exited the game")
//     }
// }
// const player1 = new player();
// player1.score+=1;
// console.log(player1.score);


class employ{
    id;
    name;
    salary;
    constructor(id,name,salary){
        this.id=id;
        this.name=name;
        this.salary=salary;
    }

    employ(){
        console.log(this.id,this.name,this.salary);
    }
}


const e1 = new employ(4,"vinit",23000);
e1.employ();

const e2 = new employ(7,"rohit",23000);
e2.employ();