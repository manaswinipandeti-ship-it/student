function loginUser() {
    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter username");
        return;
    }

    // Save logged-in user
    localStorage.setItem("loggedUser", username);
    localStorage.setItem("role", role);

    if (role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "student.html";
    }
}


// Save marks entered by admin
function saveMarks() {
    const student = document.getElementById("studentName").value.trim();
    const marks = parseInt(document.getElementById("marks").value);

    if (student === "" || isNaN(marks)) {
        alert("Please enter valid data");
        return;
    }

    let records = JSON.parse(localStorage.getItem("records")) || [];
    records.push({ student, marks });

    localStorage.setItem("records", JSON.stringify(records));

    alert("Marks saved successfully");
    displayRecords();
}

// Display all student records
function displayRecords() {
    const table = document.getElementById("recordTable");
    if (!table) return;

    table.innerHTML = "";

    const records = JSON.parse(localStorage.getItem("records")) || [];

    records.forEach((r, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${r.student}</td>
                <td>${r.marks}</td>
            </tr>
        `;
        table.innerHTML += row;
    });
}


// Show logged-in student's progress
function showProgress() {
    const user = localStorage.getItem("loggedUser");
    const records = JSON.parse(localStorage.getItem("records")) || [];

    const result = records.filter(r => r.student === user);

    const output = document.getElementById("progressData");
    if (!output) return;

    if (result.length === 0) {
        output.innerHTML = "No assessment data available.";
        return;
    }

    let total = 0;
    result.forEach(r => total += r.marks);

    const avg = total / result.length;

    let status = "Needs Improvement";
    if (avg >= 75) status = "Excellent";
    else if (avg >= 50) status = "Good";

    output.innerHTML = `
        <p><strong>Name:</strong> ${user}</p>
        <p><strong>Average Marks:</strong> ${avg.toFixed(2)}</p>
        <p><strong>Performance:</strong> ${status}</p>
    `;
}

// Logout
function logout() {
    localStorage.clear();
    window.location.href = "index.html";
}

// Auto load functions
document.addEventListener("DOMContentLoaded", () => {
    displayRecords();
    showProgress();
});
