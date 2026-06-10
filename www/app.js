// ===== Quiz Data & Configuration =====

const quizQuestions = [
    {
        id: 1,
        question: "What is your age group? 👤",
        type: "single",
        options: ["10-25 years", "26-40 years", "41-55 years", "56-70 years", "70+ years"]
    },
    {
        id: 2,
        question: "What are your main health goals? 🎯",
        type: "multiple",
        options: ["Energy & Vitality", "Weight Management", "Immune Support", "Digestive Health", "Mental Clarity", "Better Sleep"]
    },
    {
        id: 3,
        question: "How active is your daily routine? 💪",
        type: "single",
        options: ["Sedentary (mostly sitting)", "Lightly active (light exercise)", "Moderately active (regular exercise)", "Very active (intense exercise)", "Extremely active (athlete)"]
    },
    {
        id: 4,
        question: "What health concerns matter most to you? ⚠️",
        type: "multiple",
        options: ["Digestive issues", "Low energy", "Joint pain", "Stress & anxiety", "Poor skin health", "Focus problems"]
    },
    {
        id: 5,
        question: "Do you currently use supplements? 💊",
        type: "single",
        options: ["No, never used", "Occasionally", "Regularly (3-5 times/week)", "Daily", "Multiple supplements daily"]
    },
    {
        id: 6,
        question: "What product format do you prefer? 🛍️",
        type: "single",
        options: ["Capsules/Pills", "Powder/Drink mix", "Liquid/Syrup", "Gummies", "All-in-one formulas"]
    },
    {
        id: 7,
        question: "Who are you primarily shopping for? 👨‍👩‍👧‍👦",
        type: "single",
        options: ["Myself", "Family members", "Children", "Elderly parents", "Everyone in the household"]
    }
];

const productDatabase = {
    primary: [
        {
            name: "SuperLife STC30",
            description: "Premium stem cell therapy supplement",
            benefits: ["Cell regeneration", "Energy boost", "Anti-aging", "Immune support"],
            icon: "💚",
            tags: ["energy", "vitality", "anti-aging", "all-in-one"]
        },
        {
            name: "SuperLife Colon Care",
            description: "Advanced digestive and colon health formula",
            benefits: ["Digestive health", "Toxin removal", "Gut support", "Better digestion"],
            icon: "🌿",
            tags: ["digestive", "digestive-issues", "gutsupport", "liquid"]
        },
        {
            name: "SuperLife Joint Complex",
            description: "Complete joint and bone support supplement",
            benefits: ["Joint flexibility", "Pain relief", "Bone strength", "Mobility"],
            icon: "💪",
            tags: ["joint-pain", "active", "capsules"]
        },
        {
            name: "SuperLife Energy Plus",
            description: "All-natural energy and stamina formula",
            benefits: ["Energy boost", "Stamina", "Mental focus", "Physical performance"],
            icon: "⚡",
            tags: ["energy", "low-energy", "mental-clarity", "liquid"]
        },
        {
            name: "SuperLife Immune Guard",
            description: "Comprehensive immune system support",
            benefits: ["Immune strength", "Antioxidant protection", "Seasonal support"],
            icon: "🛡️",
            tags: ["immune", "stress", "capsules"]
        }
    ],
    secondary: [
        {
            name: "SuperLife Skin & Glow",
            description: "Natural skin health and beauty supplement",
            benefits: ["Clear skin", "Natural glow", "Anti-aging", "Hair & nails"],
            icon: "✨",
            tags: ["skin", "poor-skin-health"]
        },
        {
            name: "SuperLife Sleep Blend",
            description: "Relaxation and better sleep formula",
            benefits: ["Better sleep", "Relaxation", "Stress relief", "Deep rest"],
            icon: "😴",
            tags: ["sleep", "stress", "anxiety"]
        }
    ]
};

const tipsDatabase = {
    "Energy & Vitality": [
        "💡 Start your day with 20 minutes of sunlight exposure to boost natural energy.",
        "💡 Drink at least 8 glasses of water daily - dehydration is a common energy drainer.",
        "💡 Consider adding protein-rich foods to every meal for sustained energy."
    ],
    "Weight Management": [
        "💡 Include more fiber in your diet to support healthy digestion.",
        "💡 Regular walking or light exercise helps maintain a healthy weight naturally.",
        "💡 Practice mindful eating - slow down and enjoy your meals."
    ],
    "Immune Support": [
        "💡 Get 7-9 hours of quality sleep each night for optimal immune function.",
        "💡 Include colorful fruits and vegetables in your diet for antioxidants.",
        "💡 Regular gentle exercise boosts immunity without overexertion."
    ],
    "Digestive Health": [
        "💡 Eat slowly and chew food thoroughly to aid digestion.",
        "💡 Include fermented foods like yogurt and kimchi for gut health.",
        "💡 Stay hydrated and maintain a consistent meal schedule."
    ],
    "Mental Clarity": [
        "💡 Practice 10 minutes of meditation daily for mental focus.",
        "💡 Reduce screen time 1 hour before bed for better sleep quality.",
        "💡 Engage in activities you enjoy to reduce mental fog."
    ],
    "Better Sleep": [
        "💡 Maintain a consistent sleep schedule, even on weekends.",
        "💡 Create a dark, cool, quiet bedroom environment.",
        "💡 Avoid caffeine after 2 PM for better sleep quality."
    ]
};

// ===== State Management =====
let currentQuestion = 0;
let userAnswers = {};
let quizStarted = false;

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', function() {
    console.log("PJL Wellness Hub loaded");
    loadPreviousResults();
});

// ===== Quiz Functions =====
function startQuiz() {
    currentQuestion = 0;
    userAnswers = {};
    quizStarted = true;
    showScreen('quiz-screen');
    renderQuestion();
}

function renderQuestion() {
    const q = quizQuestions[currentQuestion];
    const qContainer = document.getElementById('quiz-content');
    
    let optionsHTML = '';
    const inputType = q.type === 'single' ? 'radio' : 'checkbox';
    const name = q.type === 'single' ? `question-${q.id}` : `question-${q.id}[]`;
    
    q.options.forEach((option, index) => {
        const checked = userAnswers[q.id] ? 
            (Array.isArray(userAnswers[q.id]) ? userAnswers[q.id].includes(option) : userAnswers[q.id] === option) 
            : '';
        
        optionsHTML += `
            <label class="option ${checked ? 'selected' : ''}">
                <input 
                    type="${inputType}" 
                    name="${name}" 
                    value="${option}"
                    ${checked ? 'checked' : ''}
                    onchange="updateAnswer(${q.id}, this)">
                <span>${option}</span>
            </label>
        `;
    });
    
    qContainer.innerHTML = `
        <div class="question-title">${q.question}</div>
        <div class="question-options">${optionsHTML}</div>
    `;
    
    updateProgress();
    updateButtons();
}

function updateAnswer(questionId, element) {
    const q = quizQuestions.find(x => x.id === questionId);
    
    if (q.type === 'single') {
        userAnswers[questionId] = element.value;
        // Update UI
        document.querySelectorAll(`input[name="question-${questionId}"]`).forEach(input => {
            input.parentElement.classList.toggle('selected', input.checked);
        });
    } else if (q.type === 'multiple') {
        if (!userAnswers[questionId]) userAnswers[questionId] = [];
        
        if (element.checked && !userAnswers[questionId].includes(element.value)) {
            userAnswers[questionId].push(element.value);
        } else if (!element.checked) {
            userAnswers[questionId] = userAnswers[questionId].filter(x => x !== element.value);
        }
        element.parentElement.classList.toggle('selected', element.checked);
    }
}

function nextQuestion() {
    const q = quizQuestions[currentQuestion];
    
    if (!userAnswers[q.id] || (Array.isArray(userAnswers[q.id]) && userAnswers[q.id].length === 0)) {
        alert('Please select an answer before continuing.');
        return;
    }
    
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        renderQuestion();
    } else {
        showResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
}

function updateProgress() {
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('current-q').textContent = currentQuestion + 1;
    
    const prevBtn = document.getElementById('prev-btn');
    if (currentQuestion > 0) {
        prevBtn.style.display = 'block';
    } else {
        prevBtn.style.display = 'none';
    }
}

function updateButtons() {
    const nextBtn = document.getElementById('next-btn');
    if (currentQuestion === quizQuestions.length - 1) {
        nextBtn.textContent = 'See Results ✨';
    } else {
        nextBtn.textContent = 'Next →';
    }
}

// ===== Results & Recommendations =====
function showResults() {
    renderAnswersSummary();
    generateRecommendations();
    saveQuizResults();
    showScreen('results-screen');
}

function renderAnswersSummary() {
    const summaryContainer = document.getElementById('answers-summary');
    const labels = {
        1: 'Age group',
        2: 'Health goals',
        3: 'Routine',
        4: 'Health concerns',
        5: 'Supplement use',
        6: 'Product preference',
        7: 'Shopping for'
    };

    const items = quizQuestions.map(question => {
        const value = userAnswers[question.id];
        const display = Array.isArray(value) ? value.join(', ') : value || 'Not answered';
        return `<div class="answer-item"><strong>${labels[question.id]}:</strong> ${display}</div>`;
    });

    summaryContainer.innerHTML = items.join('');
}

function generateRecommendations() {
    const tipsContainer = document.getElementById('tips-list');
    const productsContainer = document.getElementById('products-list');
    
    // Generate tips
    let tips = [];
    const goals = userAnswers[2] || [];
    
    if (Array.isArray(goals)) {
        goals.forEach(goal => {
            if (tipsDatabase[goal]) {
                tips.push(tipsDatabase[goal][Math.floor(Math.random() * tipsDatabase[goal].length)]);
            }
        });
    }
    
    if (tips.length === 0) {
        tips.push("💡 Stay hydrated and get regular movement throughout your day.");
        tips.push("💡 Practice gratitude daily for better mental wellness.");
    }
    
    tipsContainer.innerHTML = tips.map(tip => `<div class="tip-item">${tip}</div>`).join('');
    
    // Generate product recommendations
    const concerns = userAnswers[4] || [];
    const goals_array = Array.isArray(goals) ? goals : [];
    const activityLevel = userAnswers[3] || '';
    const format = userAnswers[6] || '';
    const ageGroup = userAnswers[1] || '';
    
    let recommendedProducts = [];
    
    // Score products based on answers
    productDatabase.primary.forEach(product => {
        let score = 0;
        const candidate = { ...product };
        
        // Check tags against concerns
        concerns.forEach(concern => {
            const tag = concern.toLowerCase().replace(/\s+/g, '-');
            if (candidate.tags.includes(tag)) score += 3;
        });
        
        // Check tags against goals
        goals_array.forEach(goal => {
            const tag = goal.toLowerCase().replace(/\s+/g, '-');
            if (candidate.tags.includes(tag)) score += 2;
        });
        
        // Activity level bonus for energy support when active
        if (activityLevel.toLowerCase().includes('active') && candidate.tags.includes('energy')) score += 1;
        
        // Match preferred product format
        if (format.toLowerCase().includes('capsules') && candidate.tags.includes('capsules')) score += 1;
        if (format.toLowerCase().includes('liquid') && candidate.tags.includes('liquid')) score += 1;
        if (format.toLowerCase().includes('all-in-one') && candidate.tags.includes('all-in-one')) score += 1;
        
        // Age or family-specific nudge
        if (ageGroup.includes('56') || ageGroup.includes('70') || ageGroup.includes('Elderly')) {
            if (candidate.tags.includes('immune') || candidate.tags.includes('joint-pain')) score += 1;
        }
        
        if (score > 0) {
            candidate.score = score;
            recommendedProducts.push(candidate);
        }
    });
    
    // Add some secondary products if not enough primary
    if (recommendedProducts.length < 2) {
        recommendedProducts.push(...productDatabase.secondary.slice(0, 2 - recommendedProducts.length));
    }
    
    // Sort by score and take top 3-4
    recommendedProducts.sort((a, b) => (b.score || 0) - (a.score || 0));
    recommendedProducts = recommendedProducts.slice(0, 4);
    
    // If still not enough, add popular products
    if (recommendedProducts.length < 2) {
        recommendedProducts.push(productDatabase.primary[0], productDatabase.primary[1]);
    }
    
    productsContainer.innerHTML = recommendedProducts
        .map(product => `
            <div class="product-item">
                <div class="product-name">${product.icon} ${product.name}</div>
                <p>${product.description}</p>
                <p><strong>Benefits:</strong> ${product.benefits.join(', ')}</p>
            </div>
        `)
        .join('');
}

// ===== LocalStorage Functions =====
function saveQuizResults() {
    const results = {
        timestamp: new Date().toISOString(),
        answers: userAnswers,
        recommendations: generateRecommendationsText()
    };
    localStorage.setItem('quizResults', JSON.stringify(results));
    console.log("Results saved to localStorage", results);
}

function loadPreviousResults() {
    const saved = localStorage.getItem('quizResults');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            console.log("Previous results loaded:", data);
            return data;
        } catch (e) {
            console.error("Error loading results:", e);
        }
    }
    return null;
}

function generateRecommendationsText() {
    const tips = document.getElementById('tips-list').innerText;
    const products = document.getElementById('products-list').innerText;
    return `${tips}\n\n${products}`;
}

function viewPreviousResults() {
    const results = loadPreviousResults();
    if (results) {
        userAnswers = results.answers || {};
        renderAnswersSummary();
        generateRecommendations();
        showScreen('results-screen');
        alert(`Last quiz results from ${new Date(results.timestamp).toLocaleString()} are now shown.`);
    } else {
        alert('No previous quiz results found. Take the quiz first to save your results.');
    }
}

// ===== Share & Navigation =====
function shareResults() {
    const tips = document.getElementById('tips-list').innerText;
    const products = document.getElementById('products-list').innerText;
    
    const shareText = `🌿 PJL Wellness Hub Results 💚\n\n${tips}\n\n${products}\n\n📞 Contact: +1 (555) 123-4567\n📲 WhatsApp: +1 (555) 123-4567`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareText).then(() => {
        alert('✨ Results copied to clipboard! You can now share them anywhere.');
    }).catch(err => {
        alert('📤 Here are your results:\n\n' + shareText);
    });
}

function retakeQuiz() {
    if (confirm('Start a new quiz? Your previous results will be saved.')) {
        startQuiz();
    }
}

function goHome() {
    currentQuestion = 0;
    userAnswers = {};
    quizStarted = false;
    showScreen('welcome-screen');
}

// ===== Screen Management =====
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ===== Utility Functions =====
console.log("PJL Wellness Hub App Loaded Successfully ✨");
