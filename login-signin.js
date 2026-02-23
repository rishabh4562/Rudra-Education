// ================= SIGNUP =================
document.getElementById('signupForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;

    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields.');
        return;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    try {
        const response = await fetch('http://localhost:5500/api/posts', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password,
                phone: "1234567890",
                grade_level: "10"
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Signup successful!");
            window.location.href = "./login-signinpage.html";
        } else {
            alert(data.message || "Signup failed");
        }

    } catch (error) {
        alert("Server error. Make sure backend is running.");
    }
});


// ================= LOGIN =================
document.getElementById("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch("http://localhost:5500/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Login successful");

            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userEmail", data.user.email);
            localStorage.setItem("userName", data.user.name);
            localStorage.setItem("gradeLevel", data.user.grade_level);

            window.location.href = "index.html";
        } else {
            alert(data.message || "Login failed");
        }

    } catch (error) {
        alert("Server error. Make sure backend is running.");
    }
});
let signupform = document.getElementById('signupForm')
let loginform = document.getElementById('loginForm')
function showSignup() {
    signupform.style.display = "block";
    loginform.style.display = "none";
}
function showLogin() {
    signupform.style.display = "none";
    loginform.style.display = "block";
}

