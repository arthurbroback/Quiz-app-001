import { 
    validateAnswer, 
    updateScore, 
    nextQuestion, 
    getFinalScore, 
    resetQuiz 
} from './quiz-app/src/modules/quiz.js';

import { 
    renderQuestion, 
    showFeedback, 
    showResult, 
    updateScoreDisplay, 
    showStartView, 
    showQuizView 
} from './modules/ui.js';

// Event listener för start-knapp
document.getElementById('start-btn').addEventListener('click', () => {
    resetQuiz();
    showQuizView();
    renderQuestion();
    updateScoreDisplay();
});

// Event listener för svarsalternativ
document.getElementById('answer-options').addEventListener('click', (e) => {
    if (e.target.classList.contains('answer-btn')) {
        const selectedIndex = parseInt(e.target.dataset.index);
        const isCorrect = validateAnswer(selectedIndex);
        updateScore(isCorrect);
        updateScoreDisplay();
        showFeedback(isCorrect, selectedIndex);
    }
});

// Event listener för nästa-knapp
document.getElementById('next-btn').addEventListener('click', () => {
    const hasMoreQuestions = nextQuestion();
    
    if (hasMoreQuestions) {
        renderQuestion();
    } else {
        const result = getFinalScore();
        showResult(result);
    }
});

// Event listener för omstart-knapp
document.getElementById('restart-btn').addEventListener('click', () => {
    resetQuiz();
    showStartView();
});