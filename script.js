// Variables
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

// Select elements
const display = document.getElementById("display");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");

const lapList = document.getElementById("lapList");

// Function to update time
function updateDisplay(){

    let h =
        hours < 10 ? "0" + hours : hours;

    let m =
        minutes < 10 ? "0" + minutes : minutes;

    let s =
        seconds < 10 ? "0" + seconds : seconds;

    display.innerText = `${h}:${m}:${s}`;
}

// Stopwatch logic
function stopwatch(){

    seconds++;

    if(seconds == 60){
        seconds = 0;
        minutes++;
    }

    if(minutes == 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

// Start button
startBtn.addEventListener("click", () => {

    if(timer !== null){
        clearInterval(timer);
    }

    timer = setInterval(stopwatch, 1000);
});

// Pause button
pauseBtn.addEventListener("click", () => {

    clearInterval(timer);
});

// Reset button
resetBtn.addEventListener("click", () => {

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    lapList.innerHTML = "";
});

// Lap button
lapBtn.addEventListener("click", () => {

    let lapTime = display.innerText;

    let li = document.createElement("li");

    li.innerText = lapTime;

    lapList.appendChild(li);
});