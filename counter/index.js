let counterElement = document.getElementById('counterValue');

function onIncrement() {
    const prevCount = parseInt(counterElement.textContent);  // "0" --> 0, "124" --> 124   (string --> number)
    const updatedCount = prevCount + 1;
    counterElement.textContent = updatedCount;
    if(updatedCount > 0){
        counterElement.style.color = "red";
    }
    else if(updatedCount < 0){
        counterElement.style.color = "green";
    }
    else{
        counterElement.style.color = "black";
    }
}

function onDecrement() {
    const prevCount = parseInt(counterElement.textContent);  // "0" --> 0, "124" --> 124   (string --> number)
    const updatedCount = prevCount - 1;
    counterElement.textContent = updatedCount;
    if(updatedCount > 0){
        counterElement.style.color = "red";
    }
    else if(updatedCount < 0){
        counterElement.style.color = "green";
    }
    else{
        counterElement.style.color = "black";
    }
}

function onReset(){
    // const prevCount = parseInt(counterElement.textContent);  // "0" --> 0, "124" --> 124   (string --> number)
    // const updatedCount = 0;
    counterElement.textContent = 0;

    if(updatedCount > 0){
        counterElement.style.color = "red";
    }
    else if(updatedCount < 0){
        counterElement.style.color = "green";
    }
    else{
        counterElement.style.color = "black";
    }
}