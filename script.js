const QUESTIONS_PER_SESSION = 25;
const POINTS_TO_LEVEL_UP = 4;

// Game State
const gameState = {
    level: 1,
    points: 0,
    questionsAnswered: 0,
    maxLevels: 10,
    answerTime: 10,
    
    num1: 0,
    num2: 0,
    correctAnswer: 0,
    isWaitingForAnswer: true,
    
    timerInterval: null,
    timeRemaining: 10,
    
    answerOptions: [],
    selectedAnswer: null,
    
    correctAnswers: 0,
    incorrectAnswers: 0
};

// LocalStorage key
const STORAGE_KEY = 'multiplicationHorsesLevel';

// Initialize the game
document.addEventListener('DOMContentLoaded', function() {
    console.log('Game initialized');
    
    // Load saved level from browser storage
    const savedLevel = localStorage.getItem(STORAGE_KEY);
    if (savedLevel) {
        gameState.level = parseInt(savedLevel);
    }
    
    updateDisplay();

    // Show start popup
    document.getElementById('startPopup').classList.add('show');
});

// Start the game
function startGame() {
    document.getElementById('startPopup').classList.remove('show');
    updateDisplay();
    generateNewQuestion();
}

// Reset progress
function resetProgress() {
    gameState.level = 1;
    gameState.points = 0;
    gameState.questionsAnswered = 0;
    localStorage.removeItem(STORAGE_KEY);
    updateDisplay();
}

// Get max number for current level
function getMaxNumberForLevel(level) {
    // Level 1: up to 2
    // Level 2: up to 3
    // ...
    // Level 10: up to 11
    return level + 1;
}

// Generate random wrong answers
function generateWrongAnswers(correctAnswer, count = 3) {
    const wrongAnswers = new Set();
    
    while (wrongAnswers.size < count) {
        // Generate a number within a reasonable range
        const offset = Math.floor(Math.random() * 20) - 10; // -10 to +10 range
        const wrongAnswer = correctAnswer + offset;
        
        if (wrongAnswer > 0 && wrongAnswer !== correctAnswer) {
            wrongAnswers.add(wrongAnswer);
        }
    }
    
    return Array.from(wrongAnswers);
}

// Generate new question
function generateNewQuestion() {
    // Check if session is complete before generating
    if (gameState.questionsAnswered >= QUESTIONS_PER_SESSION) {
        endSession();
        return;
    }
    
    gameState.isWaitingForAnswer = true;
    gameState.selectedAnswer = null;
    gameState.timeRemaining = gameState.answerTime;
    
    const maxProduct = gameState.level * 10;
    const minProduct = Math.max(2, maxProduct - 30);
    
    // Keep questions within roughly the current and previous two level bands.
    let num1, num2;
    do {
        num1 = Math.floor(Math.random() * 9) + 1;  // 1 to 9
        num2 = Math.floor(Math.random() * 9) + 1;  // 1 to 9
    } while (num1 * num2 < minProduct || num1 * num2 >= maxProduct);
    
    gameState.num1 = num1;
    gameState.num2 = num2;
    gameState.correctAnswer = gameState.num1 * gameState.num2;
    
    // Display the question
    document.getElementById('num1').textContent = gameState.num1;
    document.getElementById('num2').textContent = gameState.num2;
    document.getElementById('horseMessage').textContent = '';
    
    // Generate answer options
    const wrongAnswers = generateWrongAnswers(gameState.correctAnswer, 3);
    gameState.answerOptions = [gameState.correctAnswer, ...wrongAnswers];
    
    // Shuffle options
    gameState.answerOptions.sort(() => Math.random() - 0.5);
    
    // Display answer options
    displayAnswerOptions();
    
    // Start timer
    startTimer();
}

// Display answer options as buttons
function displayAnswerOptions() {
    const container = document.getElementById('answerOptions');
    container.innerHTML = '';
    
    gameState.answerOptions.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-option';
        button.textContent = answer;
        button.onclick = () => selectAnswer(answer, button);
        button.dataset.index = index;
        container.appendChild(button);
    });
}

// Select an answer
function selectAnswer(answer, buttonElement) {
    if (!gameState.isWaitingForAnswer) {
        return;
    }
    
    gameState.isWaitingForAnswer = false;
    clearInterval(gameState.timerInterval);
    gameState.selectedAnswer = answer;
    
    // Highlight selected answer
    document.querySelectorAll('.answer-option').forEach(btn => {
        btn.classList.remove('selected');
        btn.disabled = true;
    });
    buttonElement.classList.add('selected');
    
    gameState.questionsAnswered++;
    
    if (answer === gameState.correctAnswer) {
        // Correct answer!
        gameState.correctAnswers++;
        gameState.points++;
        updateDisplay();
        
        if (gameState.points >= getPointsToLevelUp()) {
            levelUp();
        } else {
            // Show positive feedback
            document.getElementById('horseMessage').textContent = '✅ Dobrze! Świetna robota!';
            setTimeout(checkAndEndSession, 1500);
        }
    } else {
        // Wrong answer
        gameState.incorrectAnswers++;
        showCorrectAnswer();
    }
}

// Show correct answer
function showCorrectAnswer() {
    document.getElementById('popupQuestion').textContent = `${gameState.num1} × ${gameState.num2} =`;
    document.getElementById('popupAnswer').textContent = gameState.correctAnswer;
    document.getElementById('answerPopup').classList.add('show');
}

// Check if session is complete and handle accordingly
function checkAndEndSession() {
    if (gameState.questionsAnswered >= QUESTIONS_PER_SESSION) {
        endSession();
    } else {
        generateNewQuestion();
    }
}

// Close popup and continue
function closePopup() {
    document.getElementById('answerPopup').classList.remove('show');
    
    // Keep half of the points after a wrong answer or timeout.
    gameState.points = Math.floor(gameState.points / 2);
    updateDisplay();
    
    checkAndEndSession();
}

// Start countdown timer
function startTimer() {
    // Clear any existing timer
    if (gameState.timerInterval) {
        clearInterval(gameState.timerInterval);
    }
    
    gameState.timeRemaining = gameState.answerTime;
    updateTimerDisplay();
    
    gameState.timerInterval = setInterval(function() {
        gameState.timeRemaining -= 1;
        updateTimerDisplay();
        
        if (gameState.timeRemaining <= 0) {
            clearInterval(gameState.timerInterval);
            if (gameState.isWaitingForAnswer) {
                // Time's up, show correct answer
                gameState.isWaitingForAnswer = false;
                document.querySelectorAll('.answer-option').forEach(btn => {
                    btn.disabled = true;
                });
                gameState.questionsAnswered++;
                gameState.incorrectAnswers++;
                showCorrectAnswer();
            }
        }
    }, 1000);
}

// Update timer display
function updateTimerDisplay() {
    const displayTime = Math.max(0, gameState.timeRemaining);
    document.getElementById('timerText').textContent = displayTime;
    
    // Add warning class when time is low
    const timerText = document.getElementById('timerText');
    if (gameState.timeRemaining <= 3) {
        timerText.classList.add('warning');
    } else {
        timerText.classList.remove('warning');
    }
}

// Level up
function levelUp() {
    if (gameState.level < gameState.maxLevels) {
        gameState.level++;
        gameState.points = 0;
        updateDisplay();
        
        // Save level to browser storage
        localStorage.setItem(STORAGE_KEY, gameState.level.toString());
        
        // Show level up celebration popup
        document.getElementById('levelUpNumber').textContent = gameState.level;
        document.getElementById('levelUpPopup').classList.add('show');
    } else {
        // Max level reached
        document.getElementById('horseMessage').innerHTML = 
            '🐴 <strong>OSIĄGNIĘTO MAKSYMALNY POZIOM!</strong> 🐴<br>Gratulacje!';
        
        setTimeout(checkAndEndSession, 2000);
    }
}

function getPointsToLevelUp() {
    return POINTS_TO_LEVEL_UP + gameState.level;
}

// Close level up popup and continue
function closeLevelUpPopup() {
    document.getElementById('levelUpPopup').classList.remove('show');
    checkAndEndSession();
}

// End session
function endSession() {
    document.getElementById('summaryLevel').textContent = gameState.level;
    document.getElementById('summaryCorrect').textContent = gameState.correctAnswers;
    document.getElementById('summaryIncorrect').textContent = gameState.incorrectAnswers;
    document.getElementById('summaryPopup').classList.add('show');
}

// Start new session
function startNewSession() {
    document.getElementById('summaryPopup').classList.remove('show');
    gameState.questionsAnswered = 0;
    // Keep points between sessions, but remove 1 if possible
    if (gameState.points > 0) {
        gameState.points--;
    }
    gameState.correctAnswers = 0;
    gameState.incorrectAnswers = 0;
    updateDisplay();
    generateNewQuestion();
}

// Stop game
function stopGame() {
    document.getElementById('sessionPopup').classList.remove('show');
    document.getElementById('gameOverMessage').textContent = 
        'Dziękujemy za grę! Udało Ci się osiągnąć poziom ' + gameState.level + '. Wróć wkrótce! 🐴';
    document.getElementById('gameOverPopup').classList.add('show');
}

// Restart game
function restartGame() {
    document.getElementById('gameOverPopup').classList.remove('show');
    gameState.questionsAnswered = 0;
    gameState.points = 0;
    updateDisplay();
    document.getElementById('startPopup').classList.add('show');
}

// Update display
function updateDisplay() {
    document.getElementById('level').textContent = gameState.level;
    document.getElementById('points').textContent = gameState.points;
    document.getElementById('pointsToLevelUp').textContent = getPointsToLevelUp();
    const displayQuestion = Math.min(gameState.questionsAnswered + 1, QUESTIONS_PER_SESSION);
    document.getElementById('questions').textContent = displayQuestion;
    document.getElementById('totalQuestions').textContent = QUESTIONS_PER_SESSION;
    document.getElementById('questionsPerSession').textContent = QUESTIONS_PER_SESSION;
}
