let startBtn = document.getElementById('startBtn');
let counterText = document.getElementById('counterText');
let timerId;

let count = 0;
startBtn.onclick = function(){
    timerId = setInterval(()=>{
        count = count+1;
        counterText.textContent = count;
    },1000);
}

document.getElementById('stopBtn').onclick = function(){
    clearInterval(timerId);
}

document.getElementById('resetBtn').onclick = function(){
    clearInterval(timerId);
    // count = 0;
    counterText.textContent = 0;
}