// Riyazmatik - 9, 10, 11-ci Sinif İmtahan və Sınaq Mühərriki (Təmiz Riyazi Mətn Formatlandırması)

let currentGradeFilter = 0;
let activeQuestions = [];
let activeQuizTitle = '';
let currentQuestionIndex = 0;
let userAnswers = [];
let quizTimer = null;
let timeLeftSeconds = 1200;

// Clean raw dollar signs and LaTeX artifacts for 100% clean Azeri math text
function formatMathText(text) {
    if (!text) return '';
    let str = text;

    // Remove raw dollar signs
    str = str.replace(/\$/g, '');

    // Replace LaTeX commands with standard readable math symbols
    str = str.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2');
    str = str.replace(/\\cdot/g, '·');
    str = str.replace(/\\times/g, '×');
    str = str.replace(/\\implies/g, '⇒');
    str = str.replace(/\\neq/g, '≠');
    str = str.replace(/\\pm/g, '±');
    str = str.replace(/\\cup/g, '∪');
    str = str.replace(/\\cap/g, '∩');
    str = str.replace(/\\alpha/g, 'α');
    str = str.replace(/\\beta/g, 'β');
    str = str.replace(/\\gamma/g, 'γ');
    str = str.replace(/\\circ/g, '°');
    str = str.replace(/\\sqrt\{([^}]+)\}/g, '√($1)');
    str = str.replace(/\\sqrt/g, '√');
    str = str.replace(/\\int/g, '∫');
    str = str.replace(/\\log_2/g, 'log₂');
    str = str.replace(/\\sin/g, 'sin');
    str = str.replace(/\\cos/g, 'cos');

    return str;
}

function getQuestionDiagramSVG(questionText, topicId) {
    if (!questionText) return '';
    const qLower = questionText.toLowerCase();

    if (qLower.includes('düzbucaqlı üçbucaq') || qLower.includes('katet') || qLower.includes('hipotenuz') || qLower.includes('pifaqor')) {
        return `
        <div style="text-align:center; margin: 1rem 0; padding: 0.75rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.06);">
            <svg width="140" height="95" viewBox="0 0 140 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="20,80 120,80 20,15" fill="rgba(56, 189, 248, 0.12)" stroke="#38bdf8" stroke-width="2.5"/>
                <rect x="20" y="68" width="12" height="12" fill="none" stroke="#38bdf8" stroke-width="1.5"/>
                <text x="8" y="52" fill="#f59e0b" font-size="12" font-weight="bold">a</text>
                <text x="65" y="93" fill="#f59e0b" font-size="12" font-weight="bold">b</text>
                <text x="75" y="42" fill="#38bdf8" font-size="13" font-weight="bold">c</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8;">Düzbucaqlı Üçbucaq</div>
        </div>`;
    }

    if (qLower.includes('üçbucaq') || qLower.includes('bucaqların cəmi') || qLower.includes('tərəf')) {
        return `
        <div style="text-align:center; margin: 1rem 0; padding: 0.75rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.06);">
            <svg width="140" height="95" viewBox="0 0 140 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="15,80 125,80 70,15" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="2.5"/>
                <text x="32" y="75" fill="#f59e0b" font-size="11" font-weight="bold">α</text>
                <text x="100" y="75" fill="#f59e0b" font-size="11" font-weight="bold">β</text>
                <text x="67" y="32" fill="#f59e0b" font-size="11" font-weight="bold">γ</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8;">Üçbucaq (α + β + γ = 180°)</div>
        </div>`;
    }

    if (qLower.includes('dairə') || qLower.includes('çevrə') || qLower.includes('radius') || qLower.includes('diametr')) {
        return `
        <div style="text-align:center; margin: 1rem 0; padding: 0.75rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.06);">
            <svg width="110" height="95" viewBox="0 0 110 95" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="55" cy="48" r="35" fill="rgba(6, 182, 212, 0.12)" stroke="#22d3ee" stroke-width="2.5"/>
                <circle cx="55" cy="48" r="3" fill="#22d3ee"/>
                <line x1="55" y1="48" x2="90" y2="48" stroke="#f59e0b" stroke-width="2"/>
                <text x="70" y="43" fill="#f59e0b" font-size="12" font-weight="bold">r</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8;">Dairə və Çevrə</div>
        </div>`;
    }

    if (qLower.includes('düzbucaqlı') || qLower.includes('kvadrat') || qLower.includes('romb') || qLower.includes('paraleloqram')) {
        return `
        <div style="text-align:center; margin: 1rem 0; padding: 0.75rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.06);">
            <svg width="130" height="85" viewBox="0 0 130 85" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="15" width="90" height="55" rx="4" fill="rgba(168, 85, 247, 0.12)" stroke="#c084fc" stroke-width="2.5"/>
                <text x="60" y="10" fill="#c084fc" font-size="11" font-weight="bold">a</text>
                <text x="115" y="45" fill="#c084fc" font-size="11" font-weight="bold">b</text>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8;">Dördbucaqlı Fiqur</div>
        </div>`;
    }

    if (topicId === 'feza_hendesesi' || qLower.includes('kub') || qLower.includes('silindr') || qLower.includes('kürə') || qLower.includes('həcm')) {
        return `
        <div style="text-align:center; margin: 1rem 0; padding: 0.75rem; background: rgba(255,255,255,0.02); border-radius: 12px; border:1px solid rgba(255,255,255,0.06);">
            <svg width="110" height="90" viewBox="0 0 110 90" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="25" width="50" height="50" rx="3" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" stroke-width="2"/>
                <rect x="40" y="10" width="50" height="50" rx="3" fill="rgba(59, 130, 246, 0.15)" stroke="#3b82f6" stroke-width="2"/>
                <line x1="20" y1="25" x2="40" y2="10" stroke="#3b82f6" stroke-width="2"/>
                <line x1="70" y1="25" x2="90" y2="10" stroke="#3b82f6" stroke-width="2"/>
                <line x1="20" y1="75" x2="40" y2="60" stroke="#3b82f6" stroke-width="2"/>
                <line x1="70" y1="75" x2="90" y2="60" stroke="#3b82f6" stroke-width="2"/>
            </svg>
            <div style="font-size:0.75rem; color:#94a3b8;">3D Fəza Fiquru</div>
        </div>`;
    }

    return '';
}

function renderExamCards(gradeFilter = 0) {
    const container = document.getElementById('exam-cards-container');
    if (!container) return;

    const data = (typeof testDatabase !== 'undefined' && testDatabase) ? testDatabase : window.testDatabase;
    if (!data || !data.classes) {
        container.innerHTML = '<div style="color:#ef4444; padding:1rem;">Məlumat bazası yüklənmədi.</div>';
        return;
    }

    container.innerHTML = '';

    data.classes.forEach(c => {
        if (gradeFilter !== 0 && c.grade !== gradeFilter) return;

        c.topics.forEach(t => {
            const card = document.createElement('div');
            card.className = 'cat-card';

            let iconEmoji = '🎯';
            if (t.id.includes('hendese')) iconEmoji = '📐';
            if (t.id.includes('tenlik') || t.id.includes('cebr')) iconEmoji = '🧮';
            if (t.id.includes('triqonometriya')) iconEmoji = '📉';
            if (t.id.includes('tureme') || t.id.includes('inteqral')) iconEmoji = '⚡';

            card.innerHTML = `
                <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
                        <div style="font-size: 2rem;">${iconEmoji}</div>
                        <span class="badge badge-blue">${c.grade}-ci Sinif</span>
                    </div>
                    <h3 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 0.4rem; color:var(--text-main);">${c.grade}-ci Sinif: ${t.name} Sınağı</h3>
                    <p style="font-size: 0.85rem; color: var(--text-muted);">${t.description} (Cəmi ${t.questions.length} Sual)</p>
                </div>
                <button class="btn-hero-primary" onclick="startSpecificQuiz(${c.grade}, '${t.id}')" style="margin-top: 1.5rem; width: 100%; font-size: 0.85rem; padding: 0.6rem 1rem;">Sınağa Başla &rarr;</button>
            `;
            container.appendChild(card);
        });
    });
}

function filterQuizzesByGrade(grade, btnElem) {
    currentGradeFilter = grade;
    document.querySelectorAll('.grade-btn').forEach(b => b.classList.remove('active'));
    btnElem.classList.add('active');
    renderExamCards(grade);
}

function startSpecificQuiz(grade, topicId) {
    const data = (typeof testDatabase !== 'undefined' && testDatabase) ? testDatabase : window.testDatabase;
    if (!data) return;

    const cls = data.classes.find(c => c.grade === grade);
    if (!cls) return;

    const topic = cls.topics.find(t => t.id === topicId);
    if (!topic) return;

    activeQuizTitle = `${grade}-ci Sinif: ${topic.name} Sınağı`;
    activeQuestions = topic.questions;
    currentQuestionIndex = 0;
    userAnswers = new Array(activeQuestions.length).fill(null);
    timeLeftSeconds = activeQuestions.length * 120;

    document.getElementById('quiz-setup-view').style.display = 'none';
    document.getElementById('quiz-active-view').style.display = 'block';
    document.getElementById('quiz-result-view').style.display = 'none';

    document.getElementById('active-quiz-title').innerText = activeQuizTitle;

    renderPalette();
    loadQuestion(0);
    startTimer();
}

function renderPalette() {
    const palette = document.getElementById('question-palette');
    if (!palette) return;
    palette.innerHTML = '';

    activeQuestions.forEach((_, idx) => {
        const item = document.createElement('button');
        item.className = 'palette-btn';
        item.innerText = idx + 1;
        item.id = `palette-item-${idx}`;
        item.onclick = () => jumpToQuestion(idx);
        palette.appendChild(item);
    });
}

function updatePaletteUI() {
    activeQuestions.forEach((_, idx) => {
        const item = document.getElementById(`palette-item-${idx}`);
        if (!item) return;

        item.classList.remove('active', 'answered');
        if (idx === currentQuestionIndex) {
            item.classList.add('active');
        } else if (userAnswers[idx] !== null && userAnswers[idx] !== '') {
            item.classList.add('answered');
        }
    });
}

function loadQuestion(index) {
    currentQuestionIndex = index;
    const q = activeQuestions[index];

    document.getElementById('q-counter-text').innerText = `Sual ${index + 1} / ${activeQuestions.length}`;

    const formattedQ = formatMathText(q.question);
    const diagramSvg = getQuestionDiagramSVG(q.question, activeQuestions.topicId);
    document.getElementById('q-text').innerHTML = `${diagramSvg} <div>${formattedQ}</div>`;

    const optionsBox = document.getElementById('q-options-box');
    optionsBox.innerHTML = '';

    if (q.type === 'multiple_choice' && q.options) {
        q.options.forEach((optObj, optIdx) => {
            const rawOptText = (typeof optObj === 'string') ? optObj : optObj.text;
            const formattedOpt = formatMathText(rawOptText);

            const optBtn = document.createElement('button');
            optBtn.className = 'quiz-opt-btn';
            optBtn.innerHTML = `<span class="opt-letter">${String.fromCharCode(65 + optIdx)}</span> <span>${formattedOpt}</span>`;

            if (userAnswers[index] === optIdx) {
                optBtn.classList.add('selected');
            }

            optBtn.onclick = () => selectOption(optIdx);
            optionsBox.appendChild(optBtn);
        });
    } else {
        const inputDiv = document.createElement('div');
        inputDiv.style.margin = '1rem 0';
        inputDiv.innerHTML = `
            <input type="text" id="open-ans-input" class="calc-input" style="width:100%; max-width:400px; font-size:1rem; padding:0.8rem;" placeholder="Cavabınızı yazın..." value="${userAnswers[index] || ''}">
            <button onclick="saveOpenAnswer()" class="btn-hero-primary" style="margin-top:0.75rem; font-size:0.85rem;">Cavabı Yadda Saxla</button>
        `;
        optionsBox.appendChild(inputDiv);
    }

    document.getElementById('btn-prev-q').disabled = (index === 0);
    document.getElementById('btn-next-q').innerText = (index === activeQuestions.length - 1) ? 'Sonuncu Sual' : 'Növbəti Sual →';

    updatePaletteUI();
}

function selectOption(optIdx) {
    userAnswers[currentQuestionIndex] = optIdx;
    loadQuestion(currentQuestionIndex);
}

function saveOpenAnswer() {
    const input = document.getElementById('open-ans-input');
    if (input) {
        userAnswers[currentQuestionIndex] = input.value.trim();
        updatePaletteUI();
    }
}

function nextQuestion() {
    saveOpenAnswer();
    if (currentQuestionIndex < activeQuestions.length - 1) {
        loadQuestion(currentQuestionIndex + 1);
    }
}

function prevQuestion() {
    saveOpenAnswer();
    if (currentQuestionIndex > 0) {
        loadQuestion(currentQuestionIndex - 1);
    }
}

function jumpToQuestion(idx) {
    saveOpenAnswer();
    loadQuestion(idx);
}

function startTimer() {
    clearInterval(quizTimer);
    updateTimerDisplay();

    quizTimer = setInterval(() => {
        timeLeftSeconds--;
        updateTimerDisplay();

        if (timeLeftSeconds <= 0) {
            clearInterval(quizTimer);
            finishQuiz();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const timerElem = document.getElementById('timer-display');
    if (!timerElem) return;

    const mins = Math.floor(timeLeftSeconds / 60);
    const secs = timeLeftSeconds % 60;
    timerElem.innerText = `⏱ ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function finishQuiz() {
    clearInterval(quizTimer);
    saveOpenAnswer();

    let correctCount = 0;
    activeQuestions.forEach((q, idx) => {
        if (q.type === 'multiple_choice') {
            const letter = String.fromCharCode(65 + userAnswers[idx]);
            if (letter === q.correct_answer || userAnswers[idx] === q.correct_answer) {
                correctCount++;
            }
        } else {
            if (userAnswers[idx] && userAnswers[idx].toString().toLowerCase() === q.correct_answer.toString().toLowerCase()) {
                correctCount++;
            }
        }
    });

    const percent = Math.round((correctCount / activeQuestions.length) * 100);

    try {
        const saved = localStorage.getItem('riyazmatik_history');
        let history = saved ? JSON.parse(saved) : [];
        history.unshift({
            title: activeQuizTitle || 'Sınaq İmtahanı',
            score: `${correctCount} / ${activeQuestions.length}`,
            percent: percent,
            date: new Date().toLocaleDateString('az-AZ', { day: 'numeric', month: 'long', year: 'numeric' })
        });
        localStorage.setItem('riyazmatik_history', JSON.stringify(history));
    } catch(e) {}

    document.getElementById('quiz-active-view').style.display = 'none';
    const resultView = document.getElementById('quiz-result-view');
    resultView.style.display = 'block';

    document.getElementById('res-score-text').innerText = `${correctCount} / ${activeQuestions.length}`;
    document.getElementById('res-percent-text').innerText = `${percent}%`;

    const reviewBox = document.getElementById('res-review-box');
    reviewBox.innerHTML = '';

    activeQuestions.forEach((q, idx) => {
        let isCorrect = false;
        let userAnsStr = 'Cavab verilməyib';

        if (q.type === 'multiple_choice') {
            if (userAnswers[idx] !== null && userAnswers[idx] !== undefined) {
                const optObj = q.options[userAnswers[idx]];
                const rawText = (typeof optObj === 'string') ? optObj : optObj.text;
                userAnsStr = formatMathText(rawText);
                const letter = String.fromCharCode(65 + userAnswers[idx]);
                isCorrect = (letter === q.correct_answer);
            }
        } else {
            if (userAnswers[idx]) {
                userAnsStr = userAnswers[idx];
                isCorrect = (userAnswers[idx].toString().toLowerCase() === q.correct_answer.toString().toLowerCase());
            }
        }

        const formattedQText = formatMathText(q.question);
        const formattedExplanation = formatMathText(q.explanation);

        const item = document.createElement('div');
        item.className = `review-item ${isCorrect ? 'correct' : 'wrong'}`;
        item.innerHTML = `
            <div style="font-weight:700; margin-bottom:0.4rem; color:var(--text-main);">
                Sual ${idx + 1}: ${formattedQText}
            </div>
            <div style="font-size:0.85rem; margin-bottom:0.3rem;">
                Sizin cavab: <strong>${userAnsStr}</strong>
                ${isCorrect ? ' ✅' : ' ❌'}
            </div>
            ${!isCorrect ? `<div style="font-size:0.85rem; color:#a7f3d0; margin-bottom:0.4rem;">Düzgün cavab: <strong>${q.correct_answer}</strong></div>` : ''}
            <div style="font-size:0.82rem; color:var(--text-muted); background:rgba(255,255,255,0.05); padding:0.6rem; border-radius:8px;">
                💡 <strong>İzah:</strong> ${formattedExplanation}
            </div>
        `;
        reviewBox.appendChild(item);
    });
}

function restartQuizSetup() {
    document.getElementById('quiz-result-view').style.display = 'none';
    document.getElementById('quiz-setup-view').style.display = 'block';
}

function initQuizEngine() {
    renderExamCards(0);

    const urlParams = new URLSearchParams(window.location.search);
    const gradeParam = parseInt(urlParams.get('grade'));
    const topicParam = urlParams.get('topic');

    if (gradeParam && topicParam) {
        startSpecificQuiz(gradeParam, topicParam);
    }
}

window.addEventListener('DOMContentLoaded', () => {
    initQuizEngine();
});
