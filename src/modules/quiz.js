import { questions } from './questions.js';

// Local state
let currentQuestionIndex = 0;
let score = 0;

export function nextQuestion() {
    currentQuestionIndex++;
    return currentQuestionIndex < questions.length;
}


export function getFinalScore() {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);
    return {
        score,
        total,
        percentage
    };
}

/**
 * Hämta aktuell fråga
 */
export function getCurrentQuestion() {
    return questions[currentQuestionIndex];
}

/**
 * Validera svar
 */
export function validateAnswer(selectedIndex) {
    const question = getCurrentQuestion();
    return selectedIndex === question.correctAnswer;
}

/**
 * Uppdatera poäng
 */
export function updateScore(isCorrect) {
    if (isCorrect) {
        score++;
    }
}

/**
 * Nollställ quiz
 */
export function resetQuiz() {
    currentQuestionIndex = 0;
    score = 0;
}

/**
 * Hämta nuvarande frågenummer
 */
export function getCurrentQuestionNumber() {
    return currentQuestionIndex + 1;
}

/**
 * Hämta totalt antal frågor
 */
export function getTotalQuestions() {
    return questions.length;
}

/**
 * Hämta nuvarande poäng
 */
export function getScore() {
    return score;
}