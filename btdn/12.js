document.addEventListener('DOMContentLoaded', () => {
    const loginFormContainer = document.getElementById('login-form');
    const signupFormContainer = document.getElementById('signup-form');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');

    showSignup.onclick = () => { loginFormContainer.style.display = 'none'; signupFormContainer.style.display = 'block'; };
    showLogin.onclick = () => { signupFormContainer.style.display = 'none'; loginFormContainer.style.display = 'block'; };

    const regForm = document.getElementById('register-form');
    const username = document.getElementById('signup-username');
    const email = document.getElementById('signup-email');
    const password = document.getElementById('signup-password');
    const verifyPassword = document.getElementById('signup-verify-password');

    function showError(input, message) {
        const formControl = input.parentElement;
        formControl.className = 'form-control error';
        const small = formControl.querySelector('.error-msg');
        small.innerText = message;
    }

    function showSuccess(input) {
        const formControl = input.parentElement;
        formControl.className = 'form-control';
    }


    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }


    regForm.addEventListener('submit', function (e) {
        e.preventDefault();
        let isFormValid = true;


        if (username.value.trim().length < 6 || username.value.trim().length > 18) {
            showError(username, 'Username phải từ 6 đến 18 ký tự');
            isFormValid = false;
        } else {
            showSuccess(username);
        }


        if (!isValidEmail(email.value.trim())) {
            showError(email, 'Email không đúng định dạng');
            isFormValid = false;
        } else {
            showSuccess(email);
        }


        if (password.value.length < 8 || password.value.length > 20) {
            showError(password, 'Mật khẩu phải từ 8 đến 20 ký tự');
            isFormValid = false;
        } else {
            showSuccess(password);
        }


        if (verifyPassword.value !== password.value || verifyPassword.value === '') {
            showError(verifyPassword, 'Mật khẩu xác nhận không trùng khớp');
            isFormValid = false;
        } else {
            showSuccess(verifyPassword);
        }


        if (isFormValid) {
            alert('Đăng ký thành công cho dự án MindX Cinema!');

        }
    });
});