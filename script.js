// script.js
const studentNames = {
    "U31WY23S0022": "Navaneeth",
    "U31WY23S0023": "Chethan", 
    "U31WY23S0024": "Harshini"
};

const lecturerNames = {
    "Nithin": "Nithin",
    "Mis_Anthu": "Mis_Anthu",
    "Mis_Harshi": "Mis_Harshi"
};

function login() {
    let role = document.getElementById("role").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // Hide login, clear error
    document.querySelector(".login-container").classList.add("hidden");
    error.innerText = "";

    if (role === "admin" && username === "admin_princi" && password === "ADmin@123") {
        showAdminDashboard();
    }
    else if (role === "lecturer" && 
        (username === "Nithin" || username === "Mis_Anthu" || username === "Mis_Harshi") &&
        password === "admin@123") {
        showLecturerDashboard(username);
    }
    else if (role === "student" &&
        (username === "U31WY23S0022" || username === "U31WY23S0023" || username === "U31WY23S0024") &&
        password === "Admin@123") {
        showStudentDashboard(username);
    }
    else {
        // Show login again on error
        document.querySelector(".login-container").classList.remove("hidden");
        error.innerText = "❌ Invalid Login";
        error.classList.add('shake');
        setTimeout(() => error.classList.remove('shake'), 500);
    }
}

function showAdminDashboard() {
    hideAllDashboards();
    document.getElementById("admin-dashboard").classList.remove("hidden");
}

function showLecturerDashboard(username) {
    hideAllDashboards();
    document.getElementById("lecturer-dashboard").classList.remove("hidden");
    document.getElementById("lecturer-welcome").innerText = `🎓 ${lecturerNames[username] || username} Dashboard`;
}

function showStudentDashboard(username) {
    hideAllDashboards();
    document.getElementById("student-dashboard").classList.remove("hidden");
    const fullName = studentNames[username] || username;
    document.getElementById("student-welcome").innerText = `📚 ${fullName} (${username}) Dashboard`;
}

function hideAllDashboards() {
    document.getElementById("admin-dashboard").classList.add("hidden");
    document.getElementById("lecturer-dashboard").classList.add("hidden"); 
    document.getElementById("student-dashboard").classList.add("hidden");
}

function logout() {
    // Hide all dashboards, show login
    hideAllDashboards();
    document.querySelector(".login-container").classList.remove("hidden");
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
}
