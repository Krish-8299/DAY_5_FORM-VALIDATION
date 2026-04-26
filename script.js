const form = document.getElementById("loginForm");

const fullname = document.getElementById("fullname");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

function showError(input, message) {
    const inputGroup = input.parentElement;
    const error = inputGroup.querySelector(".error");
    error.innerText = message;
}

function clearError(input) {
    const inputGroup = input.parentElement;
    const error = inputGroup.querySelector(".error");
    error.innerText = "";
}

function validateFullname() {
    if (fullname.value.trim().length < 3) {
        showError(fullname, "Full name must be at least 3 characters");
        return false;
    }
    clearError(fullname);
    return true;
}

function validateUsername() {
    if (username.value.trim().length < 3) {
        showError(username, "Username must be at least 3 characters");
        return false;
    }
    clearError(username);
    return true;
}

function validateEmail() {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.value.match(emailPattern)) {
        showError(email, "Enter a valid email address");
        return false;
    }
    clearError(email);
    return true;
}

function validatePhone() {
    const phonePattern = /^[0-9]{10}$/;

    if (!phone.value.match(phonePattern)) {
        showError(phone, "Enter valid 10 digit phone number");
        return false;
    }
    clearError(phone);
    return true;
}

function validatePassword() {
    if (password.value.length < 6) {
        showError(password, "Password must be at least 6 characters");
        return false;
    }
    clearError(password);
    return true;
}

function validateConfirmPassword() {
    if (confirmPassword.value !== password.value || confirmPassword.value === "") {
        showError(confirmPassword, "Passwords do not match");
        return false;
    }
    clearError(confirmPassword);
    return true;
}

fullname.addEventListener("keyup", validateFullname);
username.addEventListener("keyup", validateUsername);
email.addEventListener("keyup", validateEmail);
phone.addEventListener("keyup", validatePhone);
password.addEventListener("keyup", validatePassword);
confirmPassword.addEventListener("keyup", validateConfirmPassword);

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const isValid =
        validateFullname() &&
        validateUsername() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword() &&
        validateConfirmPassword();

    if (isValid) {
        alert("Registration Successful 🚀");
        form.reset();
    }
});