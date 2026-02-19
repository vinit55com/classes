function updateClock() {
    let currentTime = new Date();
    let hours = currentTime.getHours();
    let minutes = currentTime.getMinutes();
    let seconds = currentTime.getSeconds();

    // add leading zeros to minutes and seconds if they are less then 10
    minutes = (minutes < 10 ? "0" : "") + minutes;
    seconds = (seconds < 10 ? "0" : "") + seconds;

    // determine if its AM or PM...
    let meridiem = (hours < 12) ? "AM" : "PM";

    //convert hours to 12-hours format 
    hours = (hours > 12) ? hours - 12 : hours;

    //convert hours is 0, set it to 12 (for 12 Am)
    hours = (hours === 0) ? 12 : hours;

    //get the element by its id and set its inner html to the time
    let clockElement = document.getElementById("clock");
    clockElement.innerHTML = hours + ":" + minutes + ":" + seconds + " " + meridiem;
    // console.log(hours + ":" + minutes + ":" + seconds + " " + meridiem);

}

//call updateClock function every second
setInterval(updateClock, 1000);

//call updateClock once initially to prevent delay in displaying the time
updateClock();