let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

displayStudents();

document.getElementById("studentForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    if(editIndex === -1){

        students.push({name, marks});

    }
    else{

        students[editIndex] = {name, marks};

        editIndex = -1;
    }

    displayStudents();

    document.getElementById("studentForm").reset();

});

function displayStudents(){

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("count").innerText =
    "Total Students: " + students.length;

    students.forEach((student, index) => {

        let grade = "";

        if(student.marks >= 90){
            grade = "A";
        }
        else if(student.marks >= 80){
            grade = "B";
        }
        else if(student.marks >= 70){
            grade = "C";
        }
        else{
            grade = "D";
        }

        let status =
        student.marks >= 40 ? "Pass" : "Fail";

        let color =
        student.marks >= 40 ? "green" : "red";

        list.innerHTML += `
        <tr>

            <td>${student.name}</td>

            <td>${student.marks}</td>

            <td>${grade}</td>

            <td style="color:${color}; font-weight:bold;">
            ${status}
            </td>

            <td>

                <button onclick="editStudent(${index})">
                Edit
                </button>

                <button onclick="deleteStudent(${index})">
                Delete
                </button>

            </td>

        </tr>
        `;
    });

}

function deleteStudent(index){

    let confirmDelete =
    confirm("Are you sure you want to delete?");

    if(confirmDelete){

        students.splice(index, 1);

        displayStudents();

    }

}

function editStudent(index){

    document.getElementById("name").value =
    students[index].name;

    document.getElementById("marks").value =
    students[index].marks;

    editIndex = index;

}

function searchStudent(){

    let input =
    document.getElementById("search").value.toLowerCase();

    let rows =
    document.querySelectorAll("#studentList tr");

    rows.forEach(row => {

        let name =
        row.children[0].textContent.toLowerCase();

        if(name.includes(input)){

            row.style.display = "";

        }
        else{

            row.style.display = "none";

        }

    });

}

function darkMode(){

    document.body.classList.toggle("dark");

}