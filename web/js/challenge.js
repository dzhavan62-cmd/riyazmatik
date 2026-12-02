// İnteraktiv Hero Məsələ Həlledicisi

const heroChallenges = [
    {
        id: 12,
        category: "Riyaziyyat • Pifaqor teoremi",
        formula: "a^2 + b^2 = c^2",
        question: "Katetləri a = 3 və b = 4 olan düzbucaqlı üçbucağın hipotenuzunu (c) tapın:",
        answers: ["5", "5sm", "c=5"],
        explanation: "Düzgündür! 🎉 Pifaqor teoreminə görə: c = √(3² + 4²) = √(9 + 16) = 5."
    },
    {
        id: 13,
        category: "Cəbr • Viyet teoremi",
        formula: "x^2 - 5x + 6 = 0",
        question: "x² - 5x + 6 = 0 tənliyinin köklər cəmini tapın:",
        answers: ["5"],
        explanation: "Əla! 🎉 Viyet teoreminə görə tənliyin köklər cəmi x₁ + x₂ = -(-5) = 5-dir."
    },
    {
        id: 14,
        category: "Riyaziyyat • Faiz",
        formula: "b = a \\cdot \\frac{p}{100}",
        question: "200 ədədinin 15%-i neçəyə bərabərdir?",
        answers: ["30"],
        explanation: "Mükəmməl! 🎉 200 · (15 / 100) = 30."
    },
    {
        id: 15,
        category: "Cəbr • Kvadrat kök",
        formula: "\\sqrt{144} + \\sqrt{25}",
        question: "√144 + √25 ifadəsinin qiymətini tapın:",
        answers: ["17"],
        explanation: "Afərin! 🎉 √144 = 12 və √25 = 5. Əməl: 12 + 5 = 17."
    }
];

let currentChallengeIdx = 0;

function loadHeroChallenge(idx) {
    currentChallengeIdx = idx % heroChallenges.length;
    const c = heroChallenges[currentChallengeIdx];

    document.getElementById('chal-num').innerText = `Məsələ #${c.id}`;
    document.getElementById('chal-cat').innerText = c.category;
    document.getElementById('chal-eq').innerText = c.question;
    document.getElementById('chal-user-input').value = '';

    const feedback = document.getElementById('chal-feedback');
    feedback.style.display = 'none';
    feedback.className = 'chal-feedback-box';

    const checkBtn = document.getElementById('chal-check-btn');
    checkBtn.innerText = '✈ Yoxla';
    checkBtn.onclick = checkHeroChallenge;

    // Render math if KaTeX is available
    if (window.renderMathInElement) {
        renderMathInElement(document.getElementById('chal-left'));
    }
}

function checkHeroChallenge() {
    const input = document.getElementById('chal-user-input').value.trim().toLowerCase();
    const c = heroChallenges[currentChallengeIdx];
    const feedback = document.getElementById('chal-feedback');
    const checkBtn = document.getElementById('chal-check-btn');

    if (!input) {
        feedback.style.display = 'block';
        feedback.className = 'chal-feedback-box error';
        feedback.innerHTML = 'Zəhmət olmasa cavabınızı yazın!';
        return;
    }

    if (c.answers.includes(input)) {
        feedback.style.display = 'block';
        feedback.className = 'chal-feedback-box success';
        feedback.innerHTML = c.explanation;

        checkBtn.innerText = 'Növbəti Məsələ →';
        checkBtn.onclick = () => loadHeroChallenge(currentChallengeIdx + 1);
    } else {
        feedback.style.display = 'block';
        feedback.className = 'chal-feedback-box error';
        feedback.innerHTML = 'Yenidən cəhd edin! Düsturu diqqətlə nəzərdən keçirin.';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('chal-user-input')) {
        loadHeroChallenge(0);
    }
});
