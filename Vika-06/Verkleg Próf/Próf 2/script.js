const student = document.getElementById("student");
const studentPoints = document.getElementById("points");
const maxStudentPoints = document.getElementById("maxPoints");
const studentPercentage = document.getElementById("percentage");
const studentStatus = document.getElementById("status");

const studentName = "Sara";
let points = 32;
const maxPoints = 40;

function percentage(points, maxPoints) {
    const total = points / maxPoints * 100;
    return total;
}

let percent = percentage(points, maxPoints);

if (percent >= 60) {
    studentStatus.textContent = "Náð";
    studentStatus.classList.add("passed");
    
} else {
    studentStatus.textContent = "Ekki náð";
    studentStatus.classList.add("failed");
}

student.textContent = studentName;
studentPoints.textContent = points;
maxStudentPoints.textContent = maxPoints;
studentPercentage.textContent = percent;

