let currentQuestion = { a: 0, b: 0, answer: 0 };
let score = 0;

const questionText = document.getElementById('question-text');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const scoreValue = document.getElementById('score-value');
const quizCard = document.getElementById('quiz-card');

function generateQuestion() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    currentQuestion = {
        a: a,
        b: b,
        answer: a + b
    };
    
    // Add a small fade-in animation
    questionText.style.opacity = 0;
    setTimeout(() => {
        questionText.innerText = `${a} + ${b} = ?`;
        questionText.style.opacity = 1;
    }, 150);
    
    answerInput.value = '';
    answerInput.focus();
}

function checkAnswer() {
    const userAnswer = parseInt(answerInput.value);
    
    if (isNaN(userAnswer)) {
        showFeedback("Kripya ek number likhein!", "wrong");
        return;
    }

    if (userAnswer === currentQuestion.answer) {
        score++;
        scoreValue.innerText = score;
        scoreValue.parentElement.classList.add('pop');
        setTimeout(() => scoreValue.parentElement.classList.remove('pop'), 300);
        
        showFeedback("Sahi Javab! 🎉", "correct");
        
        setTimeout(() => {
            feedback.innerText = "";
            generateQuestion();
        }, 1000);
    } else {
        showFeedback("Galat! Phir se try karein. ❌", "wrong");
        quizCard.classList.add('shake');
        setTimeout(() => quizCard.classList.remove('shake'), 400);
    }
}

function showFeedback(text, className) {
    feedback.innerText = text;
    feedback.className = `feedback ${className}`;
}

// Event Listeners
submitBtn.addEventListener('click', checkAnswer);

answerInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

// Initialize
window.onload = () => {
    generateQuestion();
};
