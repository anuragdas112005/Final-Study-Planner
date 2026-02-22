// Timer Variables
let timerInterval;
let timeRemaining = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let isStudyMode = true; // true = study, false = break
let sessionCount = 0;

// DOM Elements
const timerDisplay = document.getElementById('timerDisplay');
const timerMode = document.getElementById('timerMode');
const sessionCountDisplay = document.getElementById('sessionCount');

// Load saved session count from localStorage
if (localStorage.getItem('pomodoroSessions')) {
    sessionCount = parseInt(localStorage.getItem('pomodoroSessions'));
    sessionCountDisplay.textContent = sessionCount;
}

// Function to format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Function to update the timer display
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeRemaining);
}

// Function to start the timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            timeRemaining--;
            updateDisplay();

            // Check if timer finished
            if (timeRemaining <= 0) {
                playAlarm();
                switchMode();
            }
        }, 1000); // Run every 1 second
    }
}

// Function to pause the timer
function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
    }
}

// Function to reset the timer
function resetTimer() {
    pauseTimer();
    isStudyMode = true;
    timeRemaining = 25 * 60;
    timerMode.textContent = 'Study Time';
    timerDisplay.style.color = '#2c3e50';
    updateDisplay();
}

// Function to switch between study and break modes
function switchMode() {
    if (isStudyMode) {
        // Switch to break mode
        isStudyMode = false;
        timeRemaining = 5 * 60; // 5 minutes break
        timerMode.textContent = 'Break Time';
        timerDisplay.style.color = '#27ae60';
        sessionCount++;
        sessionCountDisplay.textContent = sessionCount;
        
        // Save to localStorage
        localStorage.setItem('pomodoroSessions', sessionCount);
        
        // Save completed hours (each session = 25 min = 0.42 hours)
        saveCompletedTime(0.42);
    } else {
        // Switch back to study mode
        isStudyMode = true;
        timeRemaining = 25 * 60;
        timerMode.textContent = 'Study Time';
        timerDisplay.style.color = '#2c3e50';
    }
    
    updateDisplay();
    startTimer(); // Auto-start the next phase
}

// Function to save completed study time
function saveCompletedTime(hours) {
    let completedHours = parseFloat(localStorage.getItem('completedHours') || '0');
    completedHours += hours;
    localStorage.setItem('completedHours', completedHours.toFixed(2));
}

// Function to play alarm sound (using browser notification)
function playAlarm() {
    // Play a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.5;
    
    oscillator.start();
    
    // Stop after 0.5 seconds
    setTimeout(() => {
        oscillator.stop();
    }, 500);
}