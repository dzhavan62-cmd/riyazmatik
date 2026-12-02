// Riyazmatik - Qaranlıq / İşıqlı Rejim Və Mobil Hamburger Menyu Mühərriki

function applyTheme(theme) {
    if (theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('riyazmatik_theme', 'light');
        updateThemeToggleIcons('sun');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('riyazmatik_theme', 'dark');
        updateThemeToggleIcons('moon');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'light') {
        applyTheme('dark');
    } else {
        applyTheme('light');
    }
}

function updateThemeToggleIcons(iconType) {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
        if (iconType === 'sun') {
            btn.innerHTML = '<i data-lucide="sun" style="width:18px; height:18px; color:#f59e0b;"></i>';
            btn.title = 'Açıq Mod (Gündüz)';
        } else {
            btn.innerHTML = '<i data-lucide="moon" style="width:18px; height:18px; color:#94a3b8;"></i>';
            btn.title = 'Karanlık Mod (Gecə)';
        }
    });

    if (window.lucide && lucide.createIcons) {
        lucide.createIcons();
    }
}

// Mobile Hamburger Menu Toggle Function
function toggleMobileMenu() {
    let menu = document.getElementById('nav-mobile-dropdown');
    if (!menu) {
        menu = document.createElement('div');
        menu.id = 'nav-mobile-dropdown';
        menu.className = 'nav-mobile-menu';
        menu.innerHTML = `
            <a href="index.html">🏠 Ana səhifə</a>
            <a href="quiz.html">🎯 Sınaqlar</a>
            <a href="calculators.html">📖 Düsturlar</a>
            <a href="calculator.html">🧮 Kalkulyator</a>
            <a href="lessons.html">📚 Mövzular</a>
            <a href="results.html">🏆 Nəticələr</a>
            <a href="graph.html">📈 Qrafik & Çəkim</a>
        `;
        const navbar = document.querySelector('.navbar');
        if (navbar) navbar.appendChild(menu);
    }

    const currentDisplay = menu.style.display;
    menu.style.display = (currentDisplay === 'block') ? 'none' : 'block';
}

(function initTheme() {
    const savedTheme = localStorage.getItem('riyazmatik_theme');
    if (savedTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
    }
})();

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('riyazmatik_theme') || 'dark';
    applyTheme(savedTheme);

    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.onclick = toggleTheme;
    });

    // Ensure hamburger toggle button exists in navbar actions on mobile
    const actionsDiv = document.querySelector('.nav-actions');
    if (actionsDiv && !document.querySelector('.nav-hamburger')) {
        const btn = document.createElement('button');
        btn.className = 'nav-hamburger';
        btn.innerHTML = '☰';
        btn.onclick = toggleMobileMenu;
        actionsDiv.appendChild(btn);
    }
});
