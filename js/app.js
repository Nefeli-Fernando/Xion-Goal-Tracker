/*AUTHENTICATION PAGE JSS*/
//const API_BASE = 'https://api.freeprojectapi.com/api';
const authShell = document.getElementById('authShell');
const signinView = document.getElementById('signinView');
const signupView = document.getElementById('signupView');
const welcomeTitle = document.getElementById('welcomeTitle');
const welcomeCopy = document.getElementById('welcomeCopy');
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;

function notify(message) {
    toastText.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function switchView(mode) {
    const isSignup = mode === 'signup';
    authShell.classList.toggle('is-signup', isSignup);
    document.body.classList.toggle('is-signup', isSignup);

    const showEl = isSignup ? signupView : signinView;
    const hideEl = isSignup ? signinView : signupView;

    hideEl.classList.add('is-hidden');
    showEl.classList.remove('is-hidden', 'fade-enter');
    void showEl.offsetWidth;
    showEl.classList.add('fade-enter');
    welcomeTitle.textContent = isSignup ? 'Join Us Today!' : 'Welcome Back!';
    welcomeCopy.textContent = isSignup
        ? 'Create your account in under a minute and unlock your personal dashboard with secure access.'
        : 'Sign in to pick up where you left off, manage your projects, and collaborate with your team seamlessly.';
}

document.getElementById('toSignup').addEventListener('click', () => switchView('signup'));
document.getElementById('toSignin').addEventListener('click', () => switchView('signin'));

// Password visibility toggle with clean eye / eye-off icon swap
const eyeOpenSVG = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>`;
const eyeClosedSVG = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" y1="2" x2="22" y2="22" />
      </svg>`;

document.querySelectorAll('.eye-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        const input = document.getElementById(btn.dataset.target);
        if (!input) return;
        const willShow = input.type === 'password';
        input.type = willShow ? 'text' : 'password';
        btn.innerHTML = willShow ? eyeClosedSVG : eyeOpenSVG;
        btn.setAttribute('aria-label', willShow ? 'Hide password' : 'Show password');
        input.focus();
    });
});

// Validation Helpers
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setError(inputId, wrapId, errId, message) {
    const input = document.getElementById(inputId);
    const wrap = document.getElementById(wrapId);
    const err = document.getElementById(errId);
    const hasError = Boolean(message);

    wrap.classList.toggle('has-error', hasError);
    err.textContent = message || '';
    err.classList.toggle('visible', hasError);
    input.setAttribute('aria-invalid', String(hasError));
    return !hasError;
}

function validateEmail(val) {
    const trimmed = val.trim();
    if (!trimmed) return 'Email address is required.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email (e.g. name@domain.com).';
    return '';
}

function validateSigninPass(val) {
    if (!val) return 'Password is required.';
    if (val.length < 6) return 'Password must be at least 6 characters.';
    return '';
}

function validateName(val) {
    const trimmed = val.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    return '';
}

function validateSignupPass(val) {
    if (!val) return 'Password is required.';
    if (val.length < 8) return 'Use at least 8 characters.';
    if (!/[A-Za-z]/.test(val) || !/[0-9]/.test(val)) {
        return 'Include at least 1 letter and 1 number.';
    }
    return '';
}

function validateConfirmPass(passVal, confirmVal) {
    if (!confirmVal) return 'Please confirm your password.';
    if (passVal !== confirmVal) return 'Passwords do not match.';
    return '';
}

// Live Password Strength Indicator
const signupPass = document.getElementById('signupPass');
const strengthRow = document.getElementById('strengthRow');
const sBars = [document.getElementById('sBar1'), document.getElementById('sBar2'), document.getElementById('sBar3')];
const strengthLabel = document.getElementById('strengthLabel');

signupPass.addEventListener('input', () => {
    const v = signupPass.value;
    strengthRow.classList.toggle('visible', v.length > 0);
    sBars.forEach((b) => (b.className = 's-bar'));
    if (!v) return;

    let score = 1;
    if (v.length >= 8 && /[A-Za-z]/.test(v) && /[0-9]/.test(v)) score = 2;
    if (v.length >= 10 && /[A-Z]/.test(v) && /[0-9]/.test(v) && /[^A-Za-z0-9]/.test(v)) score = 3;

    const cls = score === 1 ? 'weak' : score === 2 ? 'fair' : 'strong';
    for (let i = 0; i < score; i++) sBars[i].classList.add(cls);
    strengthLabel.textContent = score === 1 ? 'Weak' : score === 2 ? 'Good' : 'Strong';
});

// Clear errors live on input & validate on blur if non-empty
const liveFields = [
    ['signinEmail', 'signinEmailWrap', 'signinEmailErr', validateEmail],
    ['signinPass', 'signinPassWrap', 'signinPassErr', validateSigninPass],
    ['signupName', 'signupNameWrap', 'signupNameErr', validateName],
    ['signupEmail', 'signupEmailWrap', 'signupEmailErr', validateEmail],
    ['signupPass', 'signupPassWrap', 'signupPassErr', validateSignupPass]
];

liveFields.forEach(([inputId, wrapId, errId, validator]) => {
    const el = document.getElementById(inputId);
    el.addEventListener('input', () => {
        if (document.getElementById(wrapId).classList.contains('has-error')) {
            setError(inputId, wrapId, errId, validator(el.value));
        }
    });
    el.addEventListener('blur', () => {
        if (el.value.length > 0) {
            setError(inputId, wrapId, errId, validator(el.value));
        }
    });
});

document.getElementById('signupConfirm').addEventListener('input', (e) => {
    if (document.getElementById('signupConfirmWrap').classList.contains('has-error')) {
        setError('signupConfirm', 'signupConfirmWrap', 'signupConfirmErr', validateConfirmPass(signupPass.value, e.target.value));
    }
});

// Sign In Submission
document.getElementById('signinForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailVal = document.getElementById('signinEmail').value;
    const passVal = document.getElementById('signinPass').value;

    const okEmail = setError('signinEmail', 'signinEmailWrap', 'signinEmailErr', validateEmail(emailVal));
    const okPass = setError('signinPass', 'signinPassWrap', 'signinPassErr', validateSigninPass(passVal));
    if (!okEmail || !okPass) return;

    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.classList.add('loading');

    try {
        const res = await apiRequest('/GoalTracker/login', 'POST', {
            emailId: emailVal.trim(),
            password: passVal
        });

        console.log(res);

        if (res.userId) {
            sessionStorage.setItem('user', JSON.stringify(res));
            window.location.href = 'index.html';
        } else {
            notify('Invalid email or password');
        }
    } catch (err) {
        console.error(err);
        notify('Could not reach the server');
    }

    btn.disabled = false;
    btn.classList.remove('loading');
});

// Create Account Submission
document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const nameVal = document.getElementById('signupName').value;
    const emailVal = document.getElementById('signupEmail').value;
    const passVal = signupPass.value;
    const mobileVal = document.getElementById('signupMobile').value;
    const confirmVal = document.getElementById('signupConfirm').value;

    const okName = setError('signupName', 'signupNameWrap', 'signupNameErr', validateName(nameVal));
    const okEmail = setError('signupEmail', 'signupEmailWrap', 'signupEmailErr', validateEmail(emailVal));
    const okPass = setError('signupPass', 'signupPassWrap', 'signupPassErr', validateSignupPass(passVal));
    const okConfirm = setError('signupConfirm', 'signupConfirmWrap', 'signupConfirmErr', validateConfirmPass(passVal, confirmVal));

    if (!okName || !okEmail || !okPass || !okConfirm) return;

    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.classList.add('loading');

    try {
                console.log('sending:', { fullName: nameVal, emailId: emailVal, mobileNo: mobileVal });
        const res = await apiRequest('/GoalTracker/register', 'POST', {
            fullName: nameVal.trim(),
            emailId: emailVal.trim(),
            mobileNo: mobileVal,
            password: passVal
        });
        console.log(res);

        if (res.userId) {
            notify(`Welcome, ${nameVal.trim()}! Account created.`);
            e.target.reset();
            strengthRow.classList.remove('visible');
            setTimeout(() => switchView('signin'), 600);
        } else {
            notify('Registration failed');
        }
    } catch (err) {
        notify('Could not reach the server');
    }

    btn.disabled = false;
    btn.classList.remove('loading');
});

////////////////////////////////////////////////////////////////////
