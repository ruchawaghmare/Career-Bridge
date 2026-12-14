/* JOB SEARCH */
function searchJobs() {
    const input = document.getElementById("jobSearch").value.toLowerCase();
    const jobs = document.querySelectorAll(".job-card");
    let count = 0;

    jobs.forEach(job => {
        const match = job.innerText.toLowerCase().includes(input);
        job.style.display = match ? "block" : "none";
        if (match) count++;
    });

    document.getElementById("noResults").hidden = count !== 0;
}


/* REGISTRATION - sends data to the backend */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            name: document.getElementById("regName").value,
            email: document.getElementById("regEmail").value,
            password: document.getElementById("regPassword").value,
            role: document.getElementById("regRole").value,
            language: document.getElementById("regLanguage").value
        };

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            document.getElementById("registerMessage").innerText = result.message;
            if (response.ok) registerForm.reset();
        } catch (error) {
            document.getElementById("registerMessage").innerText =
                "Cannot reach the server. Is it running?";
        }
    });
}


/* LOGIN - asks the backend to check email and password */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const data = {
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        };

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data)
            });
            const result = await response.json();

            if (response.ok) {
                sessionStorage.setItem("careerUser", JSON.stringify(result.user));
                window.location.href = "profile.html";
            } else {
                document.getElementById("loginMessage").innerText = result.message;
            }
        } catch (error) {
            document.getElementById("loginMessage").innerText =
                "Cannot reach the server. Is it running?";
        }
    });
}


/* PROFILE PAGE - show logged-in user's details */
const profileName = document.getElementById("profileName");

if (profileName) {
    const user = JSON.parse(sessionStorage.getItem("careerUser") || "null");

    if (!user) {
        window.location.href = "login.html";   // not logged in
    } else {
        profileName.innerText = user.name;
        document.getElementById("profileEmail").innerText = user.email;
        document.getElementById("profileRole").innerText = user.role;
        document.getElementById("profileLanguage").innerText = user.language;
    }

    document.getElementById("logoutButton").addEventListener("click", function () {
        sessionStorage.removeItem("careerUser");
        window.location.href = "index.html";
    });
}
