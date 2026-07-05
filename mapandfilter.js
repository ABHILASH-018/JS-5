const students = [
    {
        name: "ABHI",
        marks: 81,
        class: "10",
        address: "HYD"
    },
    {
        name: "DINO",
        marks: 88,
        class: "9th",
        address: "HYD"
    },
    {
        name: "HARJITH",
        marks: 95,
        class: "10th",
        address: "SANGA REDDY"
    },
    {
        name: "VINAY",
        marks: 76,
        class: "8th",
        address: "GUNTUR"
    },
    {
        name: "CHARAN",
        marks: 84,
        class: "9th",
        address: "HYD"
    }
];
const container = document.getElementById("studentContainer");

function displayStudents(studentList){

    if (studentList.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                No students found matching your search.
            </div>
        `;
        return;
    }

    container.innerHTML = studentList.map(function(student){

        return `
            <div class="card">
                <h3>${student.name}</h3>
                <p class="marks-field"><b>Marks:</b> <span class="value">${student.marks}</span></p>
                <p><b>Class:</b> <span class="value">${student.class}</span></p>
                <p><b>Address:</b> <span class="value">${student.address}</span></p>
            </div>
        `;

    }).join("");

}

displayStudents(students);

function filterStudents(){

    const searchText = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filteredStudents = students.filter(function(student){

        return student.name
            .toLowerCase()
            .includes(searchText);

    });

    displayStudents(filteredStudents);

}