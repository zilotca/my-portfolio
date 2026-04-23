
const profileForm = document.getElementById('profileForm');
const fields = ['name', 'email', 'phone', 'address', 'avatar'];


const displayElements = {
    name: document.getElementById('displayName'),
    email: document.getElementById('displayEmail'),
    phone: document.getElementById('displayPhone'),
    address: document.getElementById('displayAddress'),
    avatar: document.getElementById('displayAvatar')
};


function loadProfile() {
    const savedData = JSON.parse(localStorage.getItem('userProfile'));

    if (savedData) {

        fields.forEach(field => {
            document.getElementById(field).value = savedData[field] || '';
        });


        displayElements.name.textContent = savedData.name;
        displayElements.email.textContent = savedData.email;
        displayElements.phone.textContent = savedData.phone;
        displayElements.address.textContent = savedData.address;
        displayElements.avatar.src = savedData.avatar;
    }
}

profileForm.addEventListener('submit', function (e) {
    e.preventDefault();


    const profileData = {};
    fields.forEach(field => {
        profileData[field] = document.getElementById(field).value;
    });


    localStorage.setItem('userProfile', JSON.stringify(profileData));


    loadProfile();

    alert('Hồ sơ đã được cập nhật thành công!');
});

window.onload = loadProfile;