
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. PAGE INFORMATION
    // =====================================

    const page = document.body.dataset.page;


    // =====================================
    // 2. SWITCH LOGIN AND SIGN UP
    // =====================================

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const switchButtons = document.querySelectorAll("[data-show]");

    switchButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const target = button.dataset.show;

            if (loginForm && signupForm) {

                loginForm.classList.toggle(
                    "hidden",
                    target !== "loginForm"
                );

                signupForm.classList.toggle(
                    "hidden",
                    target !== "signupForm"
                );

            }

        });

    });


    // =====================================
    // 3. SHOW AND HIDE PASSWORD
    // =====================================

    const passwordButtons = document.querySelectorAll("[data-toggle]");

    passwordButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                button.dataset.toggle
            );

            if (input.type === "password") {

                input.type = "text";
                button.textContent = "Hide";

            } else {

                input.type = "password";
                button.textContent = "Show";

            }

        });

    });


    // =====================================
    // 4. SIGN UP
    // =====================================

    const signupFormElement = document.getElementById(
        "signupFormElement"
    );

    if (signupFormElement) {

        signupFormElement.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById(
                "signupName"
            ).value.trim();

            const email = document.getElementById(
                "signupEmail"
            ).value.trim().toLowerCase();

            const password = document.getElementById(
                "signupPassword"
            ).value;

            const confirmPassword = document.getElementById(
                "confirmPassword"
            ).value;


            // Validate password
            if (password.length < 8) {

                alert("Password must have at least 8 characters.");
                return;

            }


            // Confirm password
            if (password !== confirmPassword) {

                alert("Passwords do not match.");
                return;

            }


            // Check existing account
            const account = JSON.parse(
                localStorage.getItem("demoAccount") || "null"
            );

            if (account && account.email === email) {

                alert("This email already has an account. Please login.");
                return;

            }


            // Create account
            const newAccount = {

                name: name,
                email: email,
                password: password

            };


            localStorage.setItem(
                "demoAccount",
                JSON.stringify(newAccount)
            );


            // Create active session
            const activeUser = {

                name: name,
                email: email

            };

            sessionStorage.setItem(
                "activeUser",
                JSON.stringify(activeUser)
            );


            alert("Registration successful! Welcome to your dashboard.");


            // REDIRECT AFTER SUCCESSFUL SIGN UP
            window.location.href = "welcome.html";

        });

    }


    // =====================================
    // 5. LOGIN
    // =====================================

    const loginFormElement = document.getElementById(
        "loginFormElement"
    );

    if (loginFormElement) {

        loginFormElement.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById(
                "loginEmail"
            ).value.trim().toLowerCase();

            const password = document.getElementById(
                "loginPassword"
            ).value;


            // Get saved account
            const account = JSON.parse(
                localStorage.getItem("demoAccount") || "null"
            );


            if (!account) {

                alert("No account found. Please sign up first.");
                return;

            }


            // Check login details
            if (
                account.email === email &&
                account.password === password
            ) {

                const activeUser = {

                    name: account.name,
                    email: account.email

                };


                // Save login session
                sessionStorage.setItem(
                    "activeUser",
                    JSON.stringify(activeUser)
                );


                alert("Login successful! Welcome back.");


                // REDIRECT AFTER SUCCESSFUL LOGIN
                window.location.href = "welcome.html";

            } else {

                alert("Incorrect email or password.");

            }

        });

    }


    // =====================================
    // 6. PROTECT DASHBOARD PAGES
    // =====================================

    if (page === "welcome" || page === "dashboard") {

        const activeUser = JSON.parse(
            sessionStorage.getItem("activeUser") || "null"
        );

        if (!activeUser) {

            alert("Please login to access your dashboard.");

            window.location.href = "index.html";
            return;

        }


        // Display user name
        const nameElements = document.querySelectorAll("[data-user-name]");

        nameElements.forEach(function (element) {

            element.textContent = activeUser.name;

        });


        // Display user email
        const emailElements = document.querySelectorAll("[data-user-email]");

        emailElements.forEach(function (element) {

            element.textContent = activeUser.email;

        });

    }


    // =====================================
    // 7. LOGOUT
    // =====================================

    const logoutButton = document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", function () {

            sessionStorage.removeItem("activeUser");

            alert("You have successfully logged out.");

            window.location.href = "index.html";

        });

    }


    // =====================================
    // 8. OPEN ADDITIONAL DASHBOARD
    // =====================================

    const openDashboard = document.getElementById("openDashboard");

    if (openDashboard) {

        openDashboard.addEventListener("click", function () {

            window.location.href = "dashboard.html";

        });

    }

});
