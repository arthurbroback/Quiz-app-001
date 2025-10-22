import { getCurrentQuestion, getCurrentQuestionNumber, getTotalQuestions, getScore } from './quiz-app/src/modules/quiz.js';


//Visa aktuell fråga och svarsalternativ

export function renderQuestion() {
    const question = getCurrentQuestion();
    const questionNumber = getCurrentQuestionNumber();
    const total = getTotalQuestions();
    
    // Uppdatera frågenummer
    document.getElementById('question-number').textContent = `Fråga ${questionNumber} av ${total}`;
    
    // Uppdatera progress bar
    const progress = (questionNumber / total) * 100;
    document.getElementById('progress-bar').style.width = `${progress}%`;
    
    // Uppdatera kategori
    document.getElementById('category').textContent = question.category;
    
    // Uppdatera frågetext
    document.getElementById('question-text').textContent = question.question;
    
    // Skapa svarsalternativ
    const optionsContainer = document.getElementById('answer-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.className = 'w-full text-left p-4 rounded-lg border-2 border-gray-300 hover:border-indigo-500 hover:bg-indigo-50 transition duration-200 font-medium';
        button.dataset.index = index;
        button.classList.add('answer-btn');
        optionsContainer.appendChild(button);
    });
    
    // Dölj feedback och nästa-knapp
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
}


 //Visa feedback efter svar

export function showFeedback(isCorrect, selectedIndex) {
    const feedbackEl = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedback-text');
    const buttons = document.querySelectorAll('.answer-btn');
    const question = getCurrentQuestion();
    
    // Visa feedback
    feedbackEl.classList.remove('hidden');
    
    if (isCorrect) {
        feedbackEl.className = 'p-4 rounded-lg mb-6 bg-green-100 border-2 border-green-500';
        feedbackText.textContent = '✓ Rätt svar! Bra jobbat!';
        feedbackText.className = 'font-medium text-green-800';
    } else {
        feedbackEl.className = 'p-4 rounded-lg mb-6 bg-red-100 border-2 border-red-500';
        feedbackText.textContent = `✗ Fel svar. Rätt svar var: ${question.options[question.correctAnswer]}`;
        feedbackText.className = 'font-medium text-red-800';
    }
    
    // Markera rätt och fel svar
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === question.correctAnswer) {
            btn.className = 'w-full text-left p-4 rounded-lg border-2 border-green-500 bg-green-100 font-medium';
        } else if (index === selectedIndex && !isCorrect) {
            btn.className = 'w-full text-left p-4 rounded-lg border-2 border-red-500 bg-red-100 font-medium';
        } else {
            btn.className = 'w-full text-left p-4 rounded-lg border-2 border-gray-300 bg-gray-100 font-medium opacity-50';
        }
    });
    
    // Visa nästa-knapp
    document.getElementById('next-btn').classList.remove('hidden');
}


 // visa slutresultat
 
export function showResult(result) {
    // Dölj quiz-vy
    document.getElementById('quiz-view').classList.add('hidden');
    
    // Visa resultat-vy
    document.getElementById('result-view').classList.remove('hidden');
    
    // Uppdatera resultat
    document.getElementById('final-score').textContent = `${result.score}/${result.total}`;
    document.getElementById('percentage').textContent = `${result.percentage}%`;
    
    // Ge feedback baserat på resultat
    const feedbackMsg = document.getElementById('feedback-message');
    if (result.percentage >= 90) {
        feedbackMsg.textContent = 'Fantastiskt! Du är en riktig expert! 🌟';
    } else if (result.percentage >= 70) {
        feedbackMsg.textContent = 'Bra jobbat! Du har mycket kunskap! 👏';
    } else if (result.percentage >= 50) {
        feedbackMsg.textContent = 'Godkänt! Men du kan bli ännu bättre! 💪';
    } else {
        feedbackMsg.textContent = 'Inte dåligt, men det finns utrymme för förbättring! 📚';
    }
}

/**
 * Implementera updateScoreDisplay
 * Uppdatera poängvisning
 */
export function updateScoreDisplay() {
    const score = getScore();
    document.getElementById('score-display').textContent = `Poäng: ${score}`;
}

/**
 * Visa start-vy
 */
export function showStartView() {
    document.getElementById('start-view').classList.remove('hidden');
    document.getElementById('quiz-view').classList.add('hidden');
    document.getElementById('result-view').classList.add('hidden');
}

/**
 * Visa quiz-vy
 */
export function showQuizView() {
    document.getElementById('start-view').classList.add('hidden');
    document.getElementById('quiz-view').classList.remove('hidden');
    document.getElementById('result-view').classList.add('hidden');
}