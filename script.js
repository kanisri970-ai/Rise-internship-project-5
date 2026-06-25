let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const search = document.getElementById("search");

function displayStudents(data){
    studentList.innerHTML = "";

    data.forEach((student,index)=>{
        studentList.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>
                <button class="edit" onclick="editStudent(${index})">
                    Edit
                </button>

                <button class="delete" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });
}

function saveData(){
    localStorage.setItem("students",JSON.stringify(students));
}

form.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    students.push({name,email});

    saveData();
    displayStudents(students);

    form.reset();
});

function deleteStudent(index){
    students.splice(index,1);
    saveData();
    displayStudents(students);
}

function editStudent(index){
    let newName = prompt("Enter New Name",students[index].name);

    if(newName){
        students[index].name = newName;
        saveData();
        displayStudents(students);
    }
}

search.addEventListener("keyup",()=>{
    const value = search.value.toLowerCase();

    const filtered = students.filter(student =>
        student.name.toLowerCase().includes(value)
    );

    displayStudents(filtered);
});

displayStudents(students);