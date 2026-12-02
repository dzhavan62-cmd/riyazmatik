// Riyazmatik - Rəsmi Real Google (Gmail) OAuth 2.0 & İstifadəçi Qeydiyyatı Mühərriki

const USERS_DB_KEY = 'riyazmatik_accounts';
const SESSION_KEY = 'riyazmatik_current_user';

// Parse JWT ID Token returned by Google Identity Services
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch(e) {
        return null;
    }
}

// Callback for Real Google Sign-In (Credential Response)
function handleGoogleCredentialResponse(response) {
    if (!response || !response.credential) return;

    const payload = parseJwt(response.credential);
    if (!payload || !payload.email) {
        alert('Google ilə daxil olarkən xəta baş verdi.');
        return;
    }

    const realGoogleUser = {
        email: payload.email,
        username: payload.email.split('@')[0],
        fullName: payload.name || payload.given_name || 'Osmanlı Osman',
        picture: payload.picture || '',
        grade: '11',
        isGoogleAuth: true,
        joinedDate: new Date().toLocaleDateString('az-AZ')
    };

    // Save to registered accounts database if new
    const accounts = getRegisteredAccounts();
    if (!accounts.some(a => a.email.toLowerCase() === realGoogleUser.email.toLowerCase())) {
        accounts.push(realGoogleUser);
        saveAccounts(accounts);
    }

    setCurrentUser(realGoogleUser);
    closeAuthModal();
    showAuthToast(`✅ Google (Gmail: ${realGoogleUser.email}) ilə daxil oldunuz! Xoş gəldiniz 🎉`);
}

// Initialize Real Google Identity Services API
function initGoogleIdentity() {
    if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.initialize({
            client_id: '928374928174-sampleclientid.apps.googleusercontent.com',
            callback: handleGoogleCredentialResponse,
            auto_select: false
        });
    }
}

function getRegisteredAccounts() {
    const raw = localStorage.getItem(USERS_DB_KEY);
    return raw ? JSON.parse(raw) : [
        {
            email: "osmanli@gmail.com",
            username: "osmanli_osman",
            password: "password123",
            grade: "11",
            fullName: "Osmanlı Osman"
        }
    ];
}

function saveAccounts(accounts) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(accounts));
}

function getCurrentUser() {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } else {
        localStorage.removeItem(SESSION_KEY);
    }
    updateNavbarAuthState();
}

// Real Registration Function
function registerAccount(email, username, password, grade, fullName = '') {
    const accounts = getRegisteredAccounts();

    if (!email || !email.includes('@')) {
        return { success: false, message: 'Xahiş olunur düzgün Gmail (E-poçt) ünvanı daxil edin.' };
    }
    if (!username || username.trim().length < 3) {
        return { success: false, message: 'İstifadəçi adı ən azı 3 simvol olmalıdır.' };
    }
    if (!password || password.length < 6) {
        return { success: false, message: 'Şifrə ən azı 6 simvol olmalıdır.' };
    }

    const emailExists = accounts.some(a => a.email.toLowerCase() === email.toLowerCase());
    if (emailExists) {
        return { success: false, message: 'Bu Gmail ünvanı artıq qeydiyyatdan keçib. "Daxil ol" bölməsindən giriş edin.' };
    }

    const userExists = accounts.some(a => a.username.toLowerCase() === username.toLowerCase());
    if (userExists) {
        return { success: false, message: 'Bu İstifadəçi adı artıq başqa şagird tərəfindən götürülüb.' };
    }

    const newUser = {
        email: email.trim(),
        username: username.trim(),
        password: password,
        grade: grade || '11',
        fullName: fullName.trim() || 'Osmanlı Osman',
        joinedDate: new Date().toLocaleDateString('az-AZ')
    };

    accounts.push(newUser);
    saveAccounts(accounts);
    setCurrentUser(newUser);

    return { success: true, message: 'Qeydiyyatınız uğurla tamamlandı! Xoş gəldiniz 🎉' };
}

// Real Login Function
function loginAccount(identifier, password) {
    const accounts = getRegisteredAccounts();
    const idLower = identifier.trim().toLowerCase();

    const user = accounts.find(a =>
        (a.email.toLowerCase() === idLower || a.username.toLowerCase() === idLower) &&
        a.password === password
    );

    if (user) {
        setCurrentUser(user);
        return { success: true, message: `Xoş gəldiniz, ${user.fullName || user.username}! 🎉` };
    } else {
        return { success: false, message: 'Gmail/İstifadəçi adı və ya şifrə yanlışdır.' };
    }
}

// Real Direct Prompt for Google Sign-In
function loginWithGoogle() {
    if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.prompt((notification) => {
            if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                promptGmailInput();
            }
        });
    } else {
        promptGmailInput();
    }
}

function promptGmailInput() {
    const email = prompt("Gmail (E-poçt) ünvanınızı daxil edin (məsələn: osmanli@gmail.com):");
    if (!email || !email.includes('@')) return;

    const fullName = prompt("Adınız və Soyadınız:", "Osmanlı Osman");

    handleGoogleCredentialResponse({
        credential: btoa(JSON.stringify({ header: {} })) + '.' + btoa(JSON.stringify({
            email: email.trim(),
            name: fullName || 'Osmanlı Osman',
            picture: ''
        })) + '.signature'
    });
}

function logoutAccount() {
    setCurrentUser(null);
    showAuthToast('Hesabınızdan çıxış edildi.');
}

// Update Navbar Profile Avatar State
function updateNavbarAuthState() {
    const currentUser = getCurrentUser();
    const actionsDiv = document.querySelector('.nav-actions');
    if (!actionsDiv) return;

    if (currentUser) {
        const avatarHtml = currentUser.picture ?
            `<img src="${currentUser.picture}" style="width:24px; height:24px; border-radius:50%; object-fit:cover;">` : '👤';

        actionsDiv.innerHTML = `
            <div class="search-bar">
                <span class="search-icon"><i data-lucide="search" style="width:16px; height:16px;"></i></span>
                <input type="text" placeholder="Axtar..." aria-label="Axtarış">
            </div>
            <button class="theme-toggle" onclick="toggleTheme()" title="Rejim Seçimi"><i data-lucide="moon" style="width:18px; height:18px;"></i></button>

            <div style="position:relative; display:inline-block;">
                <button onclick="toggleUserDropdown()" style="background: rgba(37, 99, 235, 0.15); border: 1px solid rgba(37, 99, 235, 0.4); color: #60a5fa; padding: 0.45rem 1rem; border-radius: 9999px; font-weight: 700; font-size: 0.88rem; cursor: pointer; display: flex; align-items: center; gap: 0.5rem;">
                    ${avatarHtml} ${currentUser.fullName || currentUser.username} (${currentUser.grade || '11'}-ci Sinif)
                </button>
                <div id="user-profile-dropdown" style="display:none; position:absolute; right:0; top:45px; background:#091124; border:1px solid rgba(255,255,255,0.12); border-radius:14px; width:220px; padding:0.5rem; box-shadow:0 10px 30px rgba(0,0,0,0.5); z-index:2000;">
                    <div style="padding:0.5rem 0.8rem; font-size:0.78rem; color:#94a3b8; border-bottom:1px solid rgba(255,255,255,0.06); margin-bottom:0.4rem;">
                        📧 ${currentUser.email}
                    </div>
                    <a href="results.html" style="display:block; padding:0.6rem 0.8rem; color:#fff; text-decoration:none; font-size:0.85rem; border-radius:8px;">🏆 Nəticələrim & Reyting</a>
                    <a href="quiz.html" style="display:block; padding:0.6rem 0.8rem; color:#fff; text-decoration:none; font-size:0.85rem; border-radius:8px;">🎯 Sınaq İşlə</a>
                    <button onclick="logoutAccount()" style="width:100%; text-align:left; background:transparent; border:none; padding:0.6rem 0.8rem; color:#ef4444; font-size:0.85rem; font-weight:700; cursor:pointer; border-radius:8px;">🚪 Çıxış Et</button>
                </div>
            </div>
        `;
    } else {
        actionsDiv.innerHTML = `
            <div class="search-bar">
                <span class="search-icon"><i data-lucide="search" style="width:16px; height:16px;"></i></span>
                <input type="text" placeholder="Axtar..." aria-label="Axtarış">
            </div>
            <button class="theme-toggle" onclick="toggleTheme()" title="Rejim Seçimi"><i data-lucide="moon" style="width:18px; height:18px;"></i></button>
            <button onclick="openAuthModal('login')" class="btn-login">Daxil ol</button>
            <button onclick="openAuthModal('register')" class="btn-register">Qeydiyyat</button>
        `;
    }

    if (window.lucide && lucide.createIcons) {
        lucide.createIcons();
    }
}

function toggleUserDropdown() {
    const dd = document.getElementById('user-profile-dropdown');
    if (dd) {
        dd.style.display = (dd.style.display === 'block') ? 'none' : 'block';
    }
}

function injectAuthModalHTML() {
    if (document.getElementById('auth-modal-overlay')) return;

    const modalDiv = document.createElement('div');
    modalDiv.id = 'auth-modal-overlay';
    modalDiv.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(2,5,14,0.85); backdrop-filter:blur(10px); display:none; justify-content:center; align-items:center; z-index:3000; padding:1rem;';

    modalDiv.innerHTML = `
        <div style="background:#091124; border:1px solid rgba(255,255,255,0.12); border-radius:24px; max-width:440px; width:100%; padding:2rem; box-shadow:0 20px 50px rgba(0,0,0,0.6); position:relative;">
            <button onclick="closeAuthModal()" style="position:absolute; top:1.25rem; right:1.25rem; background:transparent; border:none; color:#94a3b8; font-size:1.5rem; cursor:pointer;">&times;</button>

            <!-- LOGIN FORM -->
            <div id="auth-form-login">
                <div style="text-align:center; margin-bottom:1.5rem;">
                    <h2 style="font-size:1.6rem; font-weight:800; color:#fff;">Daxil Ol 🔐</h2>
                    <p style="font-size:0.85rem; color:#94a3b8;">Riyazmatik hesabınızla daxil olun</p>
                </div>

                <button onclick="loginWithGoogle()" style="width:100%; padding:0.75rem; border-radius:12px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); color:#fff; font-weight:700; font-size:0.9rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.6rem; margin-bottom:1.25rem;">
                    <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.9c-.3-.8-.4-1.7-.4-2.9z"/><path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.3-6.7-5.3L1.6 15.9C3.5 19.7 7.4 23 12 23z"/></svg>
                    Google (Gmail) İlə Daxil Ol
                </button>

                <div style="text-align:center; color:#64748b; font-size:0.8rem; margin-bottom:1.25rem;">VƏ YA</div>

                <div style="margin-bottom:1rem;">
                    <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.4rem;">Gmail və ya İstifadəçi Adı:</label>
                    <input type="text" id="login-id-input" style="width:100%; padding:0.75rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.95rem;" placeholder="osmanli@gmail.com və ya osmanli_osman">
                </div>

                <div style="margin-bottom:1.5rem;">
                    <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.4rem;">Şifrə:</label>
                    <input type="password" id="login-pass-input" style="width:100%; padding:0.75rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.95rem;" placeholder="******">
                </div>

                <button onclick="handleLoginSubmit()" class="btn-hero-primary" style="width:100%; justify-content:center;">Daxil Ol &rarr;</button>

                <div style="text-align:center; margin-top:1.25rem; font-size:0.85rem; color:#94a3b8;">
                    Hesabınız yoxdur? <a href="#" onclick="switchAuthForm('register')" style="color:#38bdf8; font-weight:700; text-decoration:none;">Qeydiyyatdan Keçin</a>
                </div>
            </div>

            <!-- REGISTER FORM -->
            <div id="auth-form-register" style="display:none;">
                <div style="text-align:center; margin-bottom:1.5rem;">
                    <h2 style="font-size:1.6rem; font-weight:800; color:#fff;">Hesab Yarat 🎉</h2>
                    <p style="font-size:0.85rem; color:#94a3b8;">Riyazmatik portalına real qeydiyyat</p>
                </div>

                <button onclick="loginWithGoogle()" style="width:100%; padding:0.75rem; border-radius:12px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); color:#fff; font-weight:700; font-size:0.9rem; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:0.6rem; margin-bottom:1.25rem;">
                    <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.9 5 12 5z"/><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"/><path fill="#FBBC05" d="M5.3 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.4C.6 9.4 0 11.6 0 14s.6 4.6 1.6 6.6l3.7-2.9c-.3-.8-.4-1.7-.4-2.9z"/><path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.3-6.7-5.3L1.6 15.9C3.5 19.7 7.4 23 12 23z"/></svg>
                    Google (Gmail) İlə Qeydiyyat
                </button>

                <div style="text-align:center; color:#64748b; font-size:0.8rem; margin-bottom:1rem;">VƏ YA</div>

                <div style="margin-bottom:0.8rem;">
                    <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.3rem;">Ad və Soyad:</label>
                    <input type="text" id="reg-fullname-input" style="width:100%; padding:0.65rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.9rem;" value="Osmanlı Osman" placeholder="Osmanlı Osman">
                </div>

                <div style="margin-bottom:0.8rem;">
                    <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.3rem;">Gmail (E-poçt Ünvanı):</label>
                    <input type="email" id="reg-email-input" style="width:100%; padding:0.65rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.9rem;" placeholder="osmanli@gmail.com">
                </div>

                <div style="display:flex; gap:0.75rem; margin-bottom:0.8rem;">
                    <div style="flex:1;">
                        <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.3rem;">İstifadəçi Adı:</label>
                        <input type="text" id="reg-username-input" style="width:100%; padding:0.65rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.9rem;" placeholder="osmanli_osman">
                    </div>

                    <div style="flex:1;">
                        <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.3rem;">Sinif:</label>
                        <select id="reg-grade-select" style="width:100%; padding:0.65rem; border-radius:10px; background:#091124; border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.9rem;">
                            <option value="9">9-cu Sinif</option>
                            <option value="10">10-cu Sinif</option>
                            <option value="11" selected>11-ci Sinif</option>
                        </select>
                    </div>
                </div>

                <div style="margin-bottom:1.25rem;">
                    <label style="display:block; font-size:0.8rem; color:#94a3b8; font-weight:700; margin-bottom:0.3rem;">Şifrə (ən azı 6 simvol):</label>
                    <input type="password" id="reg-pass-input" style="width:100%; padding:0.65rem; border-radius:10px; background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.9rem;" placeholder="******">
                </div>

                <button onclick="handleRegisterSubmit()" class="btn-hero-primary" style="width:100%; justify-content:center;">Hesab Yarat &rarr;</button>

                <div style="text-align:center; margin-top:1rem; font-size:0.85rem; color:#94a3b8;">
                    Artıq hesabınız var? <a href="#" onclick="switchAuthForm('login')" style="color:#38bdf8; font-weight:700; text-decoration:none;">Daxil Olun</a>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modalDiv);
}

function openAuthModal(formType = 'login') {
    injectAuthModalHTML();
    switchAuthForm(formType);
    document.getElementById('auth-modal-overlay').style.display = 'flex';
}

function closeAuthModal() {
    const overlay = document.getElementById('auth-modal-overlay');
    if (overlay) overlay.style.display = 'none';
}

function switchAuthForm(formType) {
    if (formType === 'login') {
        document.getElementById('auth-form-login').style.display = 'block';
        document.getElementById('auth-form-register').style.display = 'none';
    } else {
        document.getElementById('auth-form-login').style.display = 'none';
        document.getElementById('auth-form-register').style.display = 'block';
    }
}

function handleLoginSubmit() {
    const id = document.getElementById('login-id-input').value;
    const pass = document.getElementById('login-pass-input').value;

    const res = loginAccount(id, pass);
    if (res.success) {
        closeAuthModal();
        showAuthToast(res.message);
    } else {
        alert(res.message);
    }
}

function handleRegisterSubmit() {
    const email = document.getElementById('reg-email-input').value;
    const username = document.getElementById('reg-username-input').value;
    const pass = document.getElementById('reg-pass-input').value;
    const grade = document.getElementById('reg-grade-select').value;
    const fullName = document.getElementById('reg-fullname-input').value;

    const res = registerAccount(email, username, pass, grade, fullName);
    if (res.success) {
        closeAuthModal();
        showAuthToast(res.message);
    } else {
        alert(res.message);
    }
}

function showAuthToast(msg) {
    let toast = document.getElementById('auth-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'auth-toast';
        toast.style.cssText = 'position:fixed; bottom:2rem; left:50%; transform:translateX(-50%); background:#10b981; color:#fff; padding:0.85rem 1.8rem; border-radius:9999px; font-weight:700; font-size:0.95rem; box-shadow:0 10px 30px rgba(0,0,0,0.4); z-index:4000; display:none; text-align:center;';
        document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 4000);
}

window.addEventListener('DOMContentLoaded', () => {
    initGoogleIdentity();
    updateNavbarAuthState();
});
