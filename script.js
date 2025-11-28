// Timer variables
let timerInterval;
let timeLeft = 45 * 60; // Start with 45 minutes in seconds
let isRunning = false;

// Break suggestions
const breaks = [
    { type: 'eye', content: '<div class="eye-exercise"><div class="eye"></div><div class="eye"></div></div><p>Follow the blinking eyes: Close your eyes for 5 seconds, then open.</p>' },
    { type: 'stretch', content: '<div class="stretch-exercise"><div class="arm"></div></div><p>Stretch your arms: Reach up high and hold for 10 seconds.</p>' },
    { type: 'breathing', content: '<div class="breathing"><div class="circle"></div></div><p>Breathe deeply: Inhale for 4 seconds, exhale for 4 seconds.</p>' },
    { type: 'prompt', content: '<div class="prompt">Drink water</div>' },
    { type: 'prompt', content: '<div class="prompt">Walk for 1 minute</div>' },
    { type: 'prompt', content: '<div class="prompt">Stand up and stretch</div>' }
];

// DOM elements
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const breakSection = document.getElementById('break-section');
const breakContent = document.getElementById('break-content');
const dismissBtn = document.getElementById('dismiss-btn');
const timerSection = document.getElementById('timer-section');

// Function to format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Update timer display
function updateTimer() {
    timerDisplay.textContent = formatTime(timeLeft);
    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showBreak();
    } else {
        timeLeft--;
    }
}

// Start timer
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(updateTimer, 1000);
        startBtn.style.display = 'none';
        stopBtn.style.display = 'inline';
    }
});

// Stop timer
stopBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    isRunning = false;
    startBtn.style.display = 'inline';
    stopBtn.style.display = 'none';
});

// Show random break
function showBreak() {
    const randomBreak = breaks[Math.floor(Math.random() * breaks.length)];
    breakContent.innerHTML = randomBreak.content;
    timerSection.style.display = 'none';
    breakSection.style.display = 'block';
}

// Dismiss break and reset timer
dismissBtn.addEventListener('click', () => {
    breakSection.style.display = 'none';
    timerSection.style.display = 'block';
    timeLeft = (Math.floor(Math.random() * 16) + 30) * 60; // Random 30-45 mins
    timerDisplay.textContent = formatTime(timeLeft);
    if (isRunning) {
        clearInterval(timerInterval);
        timerInterval = setInterval(updateTimer, 1000);
    }
});

// Initialize
timerDisplay.textContent = formatTime(timeLeft);