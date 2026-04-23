const userForm = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

const displayName = document.getElementById('displayName');
const displayEmail = document.getElementById('displayEmail');

function displayStoredData() {

    const storedData = JSON.parse(localStorage.getItem('userData'));

    if (storedData) {
        displayName.textContent = storedData.name;
        displayEmail.textContent = storedData.email;
    }
}

userForm.addEventListener('submit', function (event) {

    event.preventDefault();

    const userData = {
        name: nameInput.value,
        email: emailInput.value
    };

    localStorage.setItem('userData', JSON.stringify(userData));

    displayStoredData();

    userForm.reset();
});
window.onload = displayStoredData;