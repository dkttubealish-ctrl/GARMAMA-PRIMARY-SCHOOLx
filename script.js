
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. GET CURRENT PAGE
    // =================================

    const page = document.body.dataset.page;

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");


    // =================================
    // 2. SWITCH LOGIN AND SIGNUP
    // =================================

    const switchButtons = document.querySelectorAll("[data-show]");

    switchButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const target = button.dataset.show;

            loginForm.classList.toggle("hidden", target !== "loginForm");

            signupForm.classList.toggle("hidden", target !== "signupForm");

        });

    });


    // =================================
    // 3. SHOW AND HIDE PASSWORD
    // =================================

    const passwordButtons = document.querySelectorAll("[data-toggle]");

    passwordButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const inputId = button.dataset.toggle;
            const input = document.getElementById(inputId);

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }

        });

    });


    // =================================
    // 4. SIGN UP SYSTEM
    // =================================

    const signupFormElement = document.getElementById("signupFormElement");

    if (signupFormElement) {

        signupFormElement.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("signupName").value.trim();

            const email = document.getElementById("signupEmail").value.trim().toLowerCase();

            const password = document.getElementById("signupPassword").value;

            const confirmPassword = document.getElementById("confirmPassword").value;


            if (password.length < 8) {
                alert("Password must contain at least 8 characters.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match.");
                return;
            }


            // Check whether an account already exists
            const existingAccount = JSON.parse(
                localStorage.getItem("demoAccount")
            );

            if (existingAccount && existingAccount.email === email) {
                alert("This email already has an account. Please sign in.");
                return;
            }


            // Save demo account
            const account = {
                name: name,
                email: email,
                password: password
            };

            localStorage.setItem("demoAccount", JSON.stringify(account));


            // Start user session
            const user = {
                name: name,
                email: email
            };

            sessionStorage.setItem("activeUser", JSON.stringify(user));


            alert("Registration successful!");

            window.location.href = "welcome.html";

        });

    }


    // =================================
    // 5. LOGIN SYSTEM
    // =================================

    const loginFormElement = document.getElementById("loginFormElement");

    if (loginFormElement) {

        loginFormElement.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();

            const password = document.getElementById("loginPassword").value;


            const account = JSON.parse(
                localStorage.getItem("demoAccount")
            );


            if (!account) {
                alert("No account found. Please create an account first.");
                return;
            }


            if (account.email !== email || account.password !== password) {
                alert("Incorrect email or password.");
                return;
            }


            const user = {
                name: account.name,
                email: account.email
            };

            sessionStorage.setItem("activeUser", JSON.stringify(user));


            alert("Login successful!");

            window.location.href = "dashboard.html";

        });

    }


    // =================================
    // 6. DASHBOARD ACCESS
    // =================================

    if (page === "dashboard") {

        const user = JSON.parse(
            sessionStorage.getItem("activeUser")
        );

        if (!user) {
            window.location.href = "index.html";
            return;
        }

        document.getElementById("userName").textContent = user.name;

        document.getElementById("userEmail").textContent = user.email;

    }


    // =================================
    // 7. WELCOME PAGE
    // =================================

    if (page === "welcome") {

        const user = JSON.parse(
            sessionStorage.getItem("activeUser")
        );

        if (!user) {
            window.location.href = "index.html";
            return;
        }

        document.getElementById("welcomeName").textContent = user.name;

    }


    // =================================
    // 8. LOGOUT SYSTEM
    // =================================

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            sessionStorage.removeItem("activeUser");

            window.location.href = "index.html";

        });

    }


    // =================================
    // 9. CONTINUE TO DASHBOARD
    // =================================

    const continueButton = document.getElementById("continueButton");

    if (continueButton) {

        continueButton.addEventListener("click", function () {

            window.location.href = "dashboard.html";

        });

    }

});
