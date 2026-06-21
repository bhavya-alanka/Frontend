// REGISTER

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username =
            document.getElementById("regUsername").value;

        const email =
            document.getElementById("regEmail").value;

        const password =
            document.getElementById("regPassword").value;

        const user = {
            username,
            email,
            password
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Registration Successful!");

        window.location.href = "login.html";
    });
}


// LOGIN

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const username =
            document.getElementById("loginUsername").value;

        const password =
            document.getElementById("loginPassword").value;

        const savedUser =
            JSON.parse(localStorage.getItem("user"));

        if (
            savedUser &&
            username === savedUser.username &&
            password === savedUser.password
        ) {

            alert("Login Successful!");

            window.location.href = "dashboard.html";

        } else {

            alert("Invalid Username or Password");

        }
    });
}