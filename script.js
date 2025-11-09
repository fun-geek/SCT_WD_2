// DOM elements
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const millisecondsElement = document.getElementById('milliseconds');
const startButton = document.getElementById('start-btn');
const pauseButton = document.getElementById('pause-btn');
const resetButton = document.getElementById('reset-btn');
const lapButton = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps');

// Stopwatch variables
let startTime;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCount = 0;

// Event listeners
startButton.addEventListener('click', startTimer);
pauseButton.addEventListener('click', pauseTimer);
resetButton.addEventListener('click', resetTimer);
lapButton.addEventListener('click', recordLap);

// Initialize display
updateDisplay();

// Start the timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateTime, 10);
        
        // Update button states
        startButton.disabled = true;
        pauseButton.disabled = false;
        lapButton.disabled = false;
    }
}

// Pause the timer
function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
        
        // Update button states
        startButton.disabled = false;
        pauseButton.disabled = true;
    }
}

// Reset the timer
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    elapsedTime = 0;
    
    // Clear lap times
    lapsList.innerHTML = '';
    lapCount = 0;
    
    // Update display
    updateDisplay();
    
    // Update button states
    startButton.disabled = false;
    pauseButton.disabled = true;
    lapButton.disabled = true;
}

// Record lap time
function recordLap() {
    if (isRunning) {
        lapCount++;
        const lapTime = formatTime(elapsedTime);
        
        // Create lap item
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `<span>Lap ${lapCount}</span><span>${lapTime}</span>`;
        
        // Add to lap list (newest at the top)
        if (lapsList.firstChild) {
            lapsList.insertBefore(lapItem, lapsList.firstChild);
        } else {
            lapsList.appendChild(lapItem);
        }
    }
}

// Update timer display
function updateTime() {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
}

// Update the display with current time
function updateDisplay() {
    // Format time values
    const timeValues = getTimeValues(elapsedTime);
    
    // Update DOM elements
    minutesElement.textContent = timeValues.minutes;
    secondsElement.textContent = timeValues.seconds;
    millisecondsElement.textContent = timeValues.milliseconds;
}

// Get formatted time values
function getTimeValues(timeInMs) {
    // Calculate time components
    const minutes = Math.floor(timeInMs / (1000 * 60));
    const seconds = Math.floor((timeInMs % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((timeInMs % 1000) / 10);
    
    // Format with leading zeros
    return {
        minutes: minutes.toString().padStart(2, '0'),
        seconds: seconds.toString().padStart(2, '0'),
        milliseconds: milliseconds.toString().padStart(2, '0')
    };
}

// Format time for display
function formatTime(timeInMs) {
    const time = getTimeValues(timeInMs);
    return `${time.minutes}:${time.seconds}:${time.milliseconds}`;
}

// Initialize button states
pauseButton.disabled = true;
lapButton.disabled = true;