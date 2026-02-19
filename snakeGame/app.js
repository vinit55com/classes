let score = document.getElementById('score');
let canvas = document.getElementById('canvasid');
// let f1 = document.getElementById('sound');

let c1 = canvas.getContext("2d");
let unitSize = 25;
let scr=0;

//food
let foodX = Math.floor(Math.random()*400/25)*25;
let foodY = Math.floor(Math.random()*400/25)*25;

let snake = [{X:Math.floor(Math.random()*400/25)*25, Y:Math.floor(Math.random()*400/25)*25}];

function draw(){
    c1.clearRect(0,0,400,400);
    c1.fillStyle = "green";
    c1.fillRect(foodX,foodY,unitSize,unitSize);

    c1.fillStyle = "red";
    //snake increase
    snake.forEach(part=>{
        c1.fillRect(part.X,part.Y,unitSize,unitSize);
    })
}
draw();

let direction;
//move the snake
document.addEventListener('keyup',function(event){
    if(event.key=="ArrowUp" && direction!=="down") direction='up'
    if(event.key=="ArrowDown" && direction!=="up") direction="down";
    if(event.key=="ArrowLeft" && direction!=="right") direction="left";
    if(event.key=="ArrowRight" && direction!=="left") direction="right";
    draw();
});

//snake move automatically
function logic(){
    if(!direction) return;
    //adding head
    let head = {X:snake[0].X,Y:snake[0].Y}
    //move
    if(direction=="up") head.Y=head.Y-unitSize;
    if(direction=="down") head.Y=head.Y+unitSize;
    if(direction=="left") head.X=head.X-unitSize;
    if(direction=="right") head.X=head.X+unitSize;
    draw();

    // food eaten
    snake.unshift(head);
    if(head.X==foodX && head.Y==foodY){
        scr++;

        score.textContent=scr;
        foodX = Math.floor(Math.random()*400/25)*25;
        foodY = Math.floor(Math.random()*400/25)*25;
    }
    else{
        snake.pop();
    }
    draw();

    //boundries
    if(head.X<0 || head.X>400 || head.Y<0 || head.Y>400){
        alert("Game Over!!");
        
        snake[0].X = Math.floor(Math.random()*400/25)*25;
        snake[0].Y = Math.floor(Math.random()*400/25)*25;
        scr=0;
        direction=null;
        score.textContent=scr;
    }
}
setInterval(()=>{
    logic();
}, 200);






// let scoreEl = document.getElementById('score');
// let canvas = document.getElementById('canvasid');
// let c1 = canvas.getContext("2d");

// let unitSize = 25;
// let score = 0;

// // snake body (array)
// let snake = [
//     {
//         x: Math.floor(Math.random() * 400 / unitSize) * unitSize,
//         y: Math.floor(Math.random() * 400 / unitSize) * unitSize
//     }
// ];

// // direction
// let xVel = unitSize;
// let yVel = 0;

// // food
// let foodX = Math.floor(Math.random() * 400 / unitSize) * unitSize;
// let foodY = Math.floor(Math.random() * 400 / unitSize) * unitSize;

// // game loop
// let running = true;
// setInterval(gameLoop, 120);

// // draw everything
// function draw() {
//     c1.clearRect(0, 0, 400, 400);

//     // food
//     c1.fillStyle = "green";
//     c1.fillRect(foodX, foodY, unitSize, unitSize);

//     // snake
//     c1.fillStyle = "red";
//     snake.forEach(part => {
//         c1.fillRect(part.x, part.y, unitSize, unitSize);
//     });
// }

// // move snake
// function moveSnake() {
//     let head = {
//         x: snake[0].x + xVel,
//         y: snake[0].y + yVel
//     };

//     snake.unshift(head);

//     // eat food
//     if (head.x === foodX && head.y === foodY) {
//         score++;
//         scoreEl.textContent = score;

//         foodX = Math.floor(Math.random() * 400 / unitSize) * unitSize;
//         foodY = Math.floor(Math.random() * 400 / unitSize) * unitSize;
//     } else {
//         snake.pop();
//     }
// }

// // controls (FIXED EVENT)
// document.addEventListener('keydown', function (event) {
//     if (event.key === "ArrowUp" && yVel === 0) {
//         xVel = 0;
//         yVel = -unitSize;
//     }
//     if (event.key === "ArrowDown" && yVel === 0) {
//         xVel = 0;
//         yVel = unitSize;
//     }
//     if (event.key === "ArrowLeft" && xVel === 0) {
//         xVel = -unitSize;
//         yVel = 0;
//     }
//     if (event.key === "ArrowRight" && xVel === 0) {
//         xVel = unitSize;
//         yVel = 0;
//     }
// });

// // collision check
// function checkCollision() {
//     let head = snake[0];

//     // wall
//     if (
//         head.x < 0 || head.x >= 400 ||
//         head.y < 0 || head.y >= 400
//     ) {
//         running = false;
//         alert("Game Over! Score: " + score);
//         location.reload();
//     }

//     // self
//     for (let i = 1; i < snake.length; i++) {
//         if (head.x === snake[i].x && head.y === snake[i].y) {
//             running = false;
//             alert("Game Over! Score: " + score);
//             location.reload();
//         }
//     }
// }

// function gameLoop() {
//     if (!running) return;
//     moveSnake();
//     checkCollision();
//     draw();
// }







