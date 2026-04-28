let students = JSON.parse(localStorage.getItem("students")) || [];

function saveToLocalStorage() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    const studentList = document.getElementById("studentList");
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${student.name} - 
            <button onclick="markAttendance(${index}, 'Present')">Present</button>
            <button onclick="markAttendance(${index}, 'Absent')">Absent</button>
            <span>${student.status ? " | Status: " + student.status : ""}</span>
        `;

        studentList.appendChild(li);
    });
}

function addStudent() {
    const studentName = document.getElementById("studentName").value;

    if (studentName === "") {
        alert("Please enter student name");
        return;
    }

    students.push({
        name: studentName,
        status: ""
    });

    saveToLocalStorage();
    displayStudents();

    document.getElementById("studentName").value = "";
}

function markAttendance(index, status) {
    students[index].status = status;

    saveToLocalStorage();
    displayStudents();
}

displayStudents();