/* ========================================
   1. DOM ELEMENTS
======================================== */
const roleButtons = document.querySelectorAll('.role');
const roleInput = document.getElementById('role');
const registerLink = document.getElementById('registerLink');

const password = document.getElementById('password');
const toggle = document.getElementById('togglePassword');

const form = document.getElementById('loginForm');
const message = document.getElementById('message');


/* ========================================
   2. ACCOUNT ROLE SELECTOR
======================================== */
const registerPages = {
    student: 'student-registration.html',
    university: 'university-representative-registration.html'
};

function selectRole(role) {
    roleButtons.forEach((button) => {
        const selected = button.dataset.role === role;

        button.classList.toggle('active', selected);
        button.setAttribute('aria-pressed', selected);
    });

    roleInput.value = role;
    registerLink.href = registerPages[role];
}

roleButtons.forEach((button) => {
    button.addEventListener('click', () => selectRole(button.dataset.role));
});

// Allows links such as login.html?role=university
const requestedRole = new URLSearchParams(location.search).get('role');
selectRole(requestedRole === 'university' ? 'university' : 'student');


/* ========================================
   3. SHOW / HIDE PASSWORD
======================================== */
toggle.addEventListener('click', () => {
    const show = password.type === 'password';

    // Font Awesome replaces <i> with <svg>, so rebuild the icon
    toggle.innerHTML = `<i class="fa-solid ${show ? 'fa-eye-slash' : 'fa-eye'} icon"></i>`;

    password.type = show ? 'text' : 'password';
    toggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    toggle.setAttribute('aria-pressed', show);
});


/* ========================================
   4. LOGIN FORM SUBMISSION
======================================== */
// Demo submit: no backend yet
form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = 'Form is valid. Connect a backend to sign in.';
});