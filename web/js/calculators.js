// Riyazmatik - Düsturlar və İnteraktiv Həlledicilər Mühərriki

function filterFormulas(category) {
    const tagBtns = document.querySelectorAll('.tag-btn');
    tagBtns.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }

    const cards = document.querySelectorAll('.formula-card-item');
    cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (category === 'all' || (cat && cat.includes(category))) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function searchFormulas() {
    const query = document.getElementById('formula-search-input').value.toLowerCase().trim();
    const cards = document.querySelectorAll('.formula-card-item');

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function copyFormulaText(text) {
    navigator.clipboard.writeText(text).then(() => {
        const toast = document.getElementById('copy-toast');
        if (toast) {
            toast.style.display = 'block';
            setTimeout(() => { toast.style.display = 'none'; }, 2000);
        }
    });
}

// 1. Kvadrat Tənlik Həlledicisi
function solveQuadratic() {
    const a = parseFloat(document.getElementById('quad-a').value);
    const b = parseFloat(document.getElementById('quad-b').value);
    const c = parseFloat(document.getElementById('quad-c').value);
    const resDiv = document.getElementById('quad-res');

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        resDiv.innerHTML = '<p style="color: #ef4444;">Zəhmət olmasa bütün a, b və c əmsallarını daxil edin.</p>';
        return;
    }

    if (a === 0) {
        resDiv.innerHTML = '<p style="color: #ef4444;">"a" əmsalı 0 ola bilməz (əks halda xətli tənlikdir).</p>';
        return;
    }

    const D = b * b - 4 * a * c;
    let html = `<div style="font-weight:700; color:#38bdf8; margin-bottom:0.5rem;">Addım-addım Həll:</div>`;
    html += `<p>Tənlik: <strong>${a}x² ${b >= 0 ? '+ ' + b : b}x ${c >= 0 ? '+ ' + c : c} = 0</strong></p>`;
    html += `<p>1. Diskriminant: <strong>D = b² - 4ac</strong> = (${b})² - 4·(${a})·(${c}) = <strong>${D}</strong></p>`;

    if (D > 0) {
        const sqrtD = Math.sqrt(D);
        const x1 = (-b + sqrtD) / (2 * a);
        const x2 = (-b - sqrtD) / (2 * a);
        html += `<p>2. D > 0 (2 müxtəlif həqiqi kök var):</p>`;
        html += `<p>√D = √${D} ≈ ${sqrtD.toFixed(3)}</p>`;
        html += `<p><strong>x₁</strong> = (${-b} + ${sqrtD.toFixed(3)}) / ${2 * a} = <span style="color:#34d399; font-weight:800; font-size:1.1rem;">${x1.toFixed(3)}</span></p>`;
        html += `<p><strong>x₂</strong> = (${-b} - ${sqrtD.toFixed(3)}) / ${2 * a} = <span style="color:#34d399; font-weight:800; font-size:1.1rem;">${x2.toFixed(3)}</span></p>`;
    } else if (D === 0) {
        const x = -b / (2 * a);
        html += `<p>2. D = 0 (1 yeganə kök var):</p>`;
        html += `<p><strong>x</strong> = ${-b} / ${2 * a} = <span style="color:#34d399; font-weight:800; font-size:1.1rem;">${x.toFixed(3)}</span></p>`;
    } else {
        html += `<p>2. D < 0 olduğu üçün <strong>həqiqi kök yoxdur</strong> (köklər kompleksdir).</p>`;
    }

    resDiv.innerHTML = html;
}

// 2. Pifaqor Teoremi Həlledicisi
function solvePythagoras() {
    const a = parseFloat(document.getElementById('pyth-a').value);
    const b = parseFloat(document.getElementById('pyth-b').value);
    const resDiv = document.getElementById('pyth-res');

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        resDiv.innerHTML = '<p style="color: #ef4444;">Düzgün katet uzunluqları daxil edin.</p>';
        return;
    }

    const cSquare = a * a + b * b;
    const c = Math.sqrt(cSquare);

    let html = `<div style="font-weight:700; color:#38bdf8; margin-bottom:0.5rem;">Pifaqor Teoremi ilə Həll:</div>`;
    html += `<p>c² = a² + b² = ${a}² + ${b}² = ${a * a} + ${b * b} = <strong>${cSquare}</strong></p>`;
    html += `<p>Hipotenuz: <strong>c = √${cSquare}</strong> = <span style="color:#34d399; font-weight:800; font-size:1.1rem;">${c.toFixed(3)} sm</span></p>`;

    resDiv.innerHTML = html;
}
