class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        if (name.trim() === "") {
            throw new Error("من فضلك أدخلي اسم الطالب");
        }

        this.#name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    #checkValue(value, title) {
        if (value === "" || value === null || !Number.isFinite(Number(value))) {
            throw new Error("من فضلك أدخلي " + title);
        }

        if (Number(value) < 0 || Number(value) > 100) {
            throw new Error(title + " يجب أن تكون من 0 إلى 100");
        }

        return Number(value);
    }

    set grade1(value) {
        this.#grade1 = this.#checkValue(value, "درجة المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.#checkValue(value, "درجة المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.#checkValue(value, "درجة المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.#checkValue(value, "نسبة الحضور");
    }

    get name() {
        return this.#name;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

let studentsList = [];

let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");
let committee = document.getElementById("committee");

let errorMessage = document.getElementById("errorMessage");
let studentsBox = document.getElementById("studentsList");
let report = document.getElementById("report");

addStudent.addEventListener("click", function () {
    try {
        errorMessage.textContent = "";

        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        let p = document.createElement("p");
        p.textContent = student.name;
        studentsBox.appendChild(p);

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorMessage.textContent = error.message;
    }
});

committee.addEventListener("click", function () {
    let students = studentsList.filter(function (student) {
        return student.average >= 40 && student.average <= 49;
    });

    let newGrades = students.map(function (student) {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    let total = newGrades.reduce(function (sum, student) {
        return sum + student.average;
    }, 0);

    let average = 0;

    if (newGrades.length > 0) {
        average = total / newGrades.length;
    }

    report.innerHTML = `
        <p>عدد الطلاب المتعثرين: ${newGrades.length}</p>
        <p>أسماء الطلاب:</p>
    `;

    let ul = document.createElement("ul");

    newGrades.forEach(function (student) {
        let li = document.createElement("li");
        li.textContent = student.name + " - المتوسط بعد الرأفة: " + student.average.toFixed(2);
        ul.appendChild(li);
    });

    report.appendChild(ul);

    let result = document.createElement("p");
    result.textContent = "المتوسط العام بعد الرأفة: " + average.toFixed(2);
    report.appendChild(result);
});