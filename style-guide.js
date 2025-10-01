// Style Quiz Data
const styleQuiz = {
    questions: [
        {
            question: "Which colors do you gravitate towards most?",
            options: ["Neutral and classic", "Bold and vibrant", "Soft and muted", "Dark and mysterious"]
        },
        {
            question: "How would you describe your ideal outfit?",
            options: ["Comfortable and casual", "Trendy and fashionable", "Classic and timeless", "Unique and artistic"]
        },
        {
            question: "What's your preferred shopping style?",
            options: ["Quality basics that last", "Latest trends", "Vintage and second-hand", "Designer pieces"]
        }
    ],
    currentQuestion: 0
};

// Wardrobe Essentials Data
const wardrobeData = {
    basics: [
        { name: "White T-Shirt", description: "A versatile staple for any wardrobe" },
        { name: "Dark Jeans", description: "Classic denim that goes with everything" },
        { name: "Black Blazer", description: "Perfect for dressing up or down" }
    ],
    workwear: [
        { name: "Tailored Pants", description: "Professional and comfortable" },
        { name: "Button-Down Shirt", description: "Clean and professional look" },
        { name: "Pencil Skirt", description: "Timeless office wear essential" }
    ],
    casual: [
        { name: "Sneakers", description: "Comfortable everyday footwear" },
        { name: "Casual Jacket", description: "Layer for style and warmth" },
        { name: "Comfortable Sweater", description: "Cozy and stylish" }
    ],
    formal: [
        { name: "Evening Dress", description: "For special occasions" },
        { name: "Suit", description: "Classic formal attire" },
        { name: "Dress Shoes", description: "Complete your formal look" }
    ]
};

// Initialize the quiz
function initializeQuiz() {
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const progress = document.getElementById('quiz-progress');

    if (quizQuestion && quizOptions) {
        displayQuestion(styleQuiz.currentQuestion);
    }
}

// Display quiz question
function displayQuestion(questionIndex) {
    const question = styleQuiz.questions[questionIndex];
    const quizQuestion = document.getElementById('quiz-question');
    const quizOptions = document.getElementById('quiz-options');
    const progress = document.getElementById('quiz-progress');

    if (quizQuestion && quizOptions) {
        quizQuestion.innerHTML = `<h3>${question.question}</h3>`;
        quizOptions.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('div');
            button.className = 'quiz-option';
            button.textContent = option;
            button.onclick = () => selectOption(index);
            quizOptions.appendChild(button);
        });

        // Update progress bar
        const progressWidth = ((questionIndex + 1) / styleQuiz.questions.length) * 100;
        progress.style.width = `${progressWidth}%`;
    }
}

// Handle option selection
function selectOption(optionIndex) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(option => option.classList.remove('selected'));
    options[optionIndex].classList.add('selected');

    setTimeout(() => {
        nextQuestion();
    }, 500);
}

// Move to next question
function nextQuestion() {
    if (styleQuiz.currentQuestion < styleQuiz.questions.length - 1) {
        styleQuiz.currentQuestion++;
        displayQuestion(styleQuiz.currentQuestion);
    } else {
        showResults();
    }
}

// Show quiz results
function showResults() {
    const quizContainer = document.querySelector('.quiz-container');
    if (quizContainer) {
        quizContainer.innerHTML = `
            <h3>Your Style Profile</h3>
            <p>Based on your answers, you have a versatile style that combines classic elements with personal flair. 
            Check out our personalized recommendations below!</p>
        `;
    }
}

// Initialize wardrobe builder
function initializeWardrobeBuilder() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const wardrobeItems = document.getElementById('wardrobeItems');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.dataset.category;
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            displayWardrobeItems(category);
        });
    });

    // Display initial category (basics)
    displayWardrobeItems('basics');
}

// Display wardrobe items
function displayWardrobeItems(category) {
    const wardrobeItems = document.getElementById('wardrobeItems');
    const items = wardrobeData[category];

    if (wardrobeItems && items) {
        wardrobeItems.innerHTML = items.map(item => `
            <div class="wardrobe-item" data-aos="fade-up">
                <h4>${item.name}</h4>
                <p>${item.description}</p>
            </div>
        `).join('');
    }
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', () => {
    initializeQuiz();
    initializeWardrobeBuilder();
});