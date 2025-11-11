var userName = document.getElementById("name");
var userEmail = document.getElementById("email");
var userPassword = document.getElementById("pass");
var signupMessage = document.querySelector(".signup-message");
var signupButton=document.querySelector(".signup-btn");
var loginEmail=document.getElementById("loginemail");
var loginPass=document.getElementById("loginpass");
var loginMessage = document.querySelector(".login-message");
var welcomeMessage=document.getElementById("welcome-msg");
var loginInputs
var users = [];
var regex = {
    nameRegex: /^[A-Za-z][A-Za-z0-9 _-]{2,19}$/,
    emailRegex: /^[\w.-]+@[\w.-]+\.\w{2,}$/,
    passwordRegex: /^.{8,}$/,
};
if (localStorage.getItem("users") != null) {
    users = JSON.parse(localStorage.getItem("users"));
}
function addUser() {
    if (userName.value === "" || userEmail.value === "" || userPassword.value === "") {
        signupMessage.innerHTML = "All inputs are required";
        signupMessage.classList.replace("d-none", "d-block")
        return;
    }
    if (validateSignup()) {
        var emailExists = users.some(u => u.email === userEmail.value);
        if (emailExists) {
            signupMessage.innerHTML = "User already exists!";
            signupMessage.classList.replace("d-none", "d-block");
            return;
        }
        var user = {
            name: userName.value,
            email: userEmail.value,
            password: userPassword.value
        };
        users.push(user);
        localStorage.setItem("users", JSON.stringify(users));
        signupMessage.innerHTML = "User added successfully! Redirecting to login...";
        signupMessage.classList.replace("d-none", "d-block");
        signupMessage.classList.replace("text-danger", "text-success");
        clearForm();
        setTimeout(() => {window.location.href = "index.html"; }, 1000);
    }
}
function validateSignup() {
    if (!regex.nameRegex.test(userName.value)) {
        signupMessage.innerHTML = "Invalid username";
        signupMessage.classList.replace("d-none", "d-block");
        return false;
    }
    if (!regex.emailRegex.test(userEmail.value)) {
        signupMessage.innerHTML = "Invalid email format";
        signupMessage.classList.replace("d-none", "d-block");
        return false;
    }
    if (!regex.passwordRegex.test(userPassword.value)) {
        signupMessage.innerHTML = "Password must be at least 8 characters";
        signupMessage.classList.replace("d-none", "d-block");
        return false;
    }
    signupMessage.classList.replace("d-block", "d-none");
    return true;
}
function clearForm() {
    userName.value = "";
    userEmail.value = "";
    userPassword.value = "";
}
function verifyUser(){
    if(loginEmail.value==="" || loginPass.value===""){
        loginMessage.innerHTML="All inputs are required !";
        loginMessage.classList.replace("d-none","d-block");
        return;
    }
    var user = users.find(u => u.email.toLowerCase() === loginEmail.value.toLowerCase());
    if(!user){
        loginMessage.innerHTML="User not found !";
        loginMessage.classList.replace("d-none","d-block");
        return;
    }
    else if(user.password != loginPass.value){
        loginMessage.innerHTML="Password is wrong !";
        loginMessage.classList.replace("d-none","d-block");
        return;
    }
    loginMessage.innerHTML="Login successful! Redirecting...";
    loginMessage.classList.replace("d-none","d-block");
    loginMessage.classList.replace("text-danger","text-success");
    localStorage.setItem("currentuser",JSON.stringify(user));
    setTimeout(() => {window.location.href = "welcome.html"; }, 1000);
}
if (window.location.pathname.includes("welcome.html")) {
    var user = JSON.parse(localStorage.getItem("currentuser"));
    if (user) {
        welcomeMessage.textContent = `Welcome, ${user.name}!`;
    } else {
        window.location.href = "index.html";
    }
}
function logout() {
    localStorage.removeItem("currentuser");
    window.location.href = "index.html";
}