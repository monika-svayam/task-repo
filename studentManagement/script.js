

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

function saveData(){
localStorage.setItem("students",JSON.stringify(students));
}

function renderStudents(list = students){

let table = document.getElementById("studentTable"); 

table.innerHTML="";

list.forEach((student,index)=>{

let status = student.marks >= 50 ? "Pass" : "Fail";

let row = `
<tr>
<td>${student.name}</td>
<td>${student.roll}</td>
<td>${student.course}</td>
<td>${student.marks}</td>
<td>${status}</td>
<td>
<button class="edit" onclick="editStudent(${index})">Edit</button>
<button class="delete" onclick="deleteStudent(${index})">Delete</button>
</td>
</tr>
`;

table.innerHTML += row;

});

document.getElementById("total").innerText = students.length;

}

document.getElementById("studentForm").addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value.trim();
let roll = document.getElementById("roll").value.trim();
let course = document.getElementById("course").value.trim();
let marks = Number(document.getElementById("marks").value);

if(name===""){
alert("Name cannot be empty");
return;
}

if(marks <0 || marks>100){
alert("Marks must be between 0-100");
return;
}

let duplicate = students.find(s=>s.roll===roll);

if(duplicate && editIndex === -1){
alert("Roll number must be unique");
return;
}

let student = {name,roll,course,marks};

if(editIndex === -1){

students.push(student);

}else{

students[editIndex] = student;
editIndex = -1;

}

saveData();

renderStudents();

this.reset();

});

function deleteStudent(index){

students.splice(index,1);

saveData();

renderStudents();

}

function editStudent(index){

let s = students[index];

document.getElementById("name").value = s.name;
document.getElementById("roll").value = s.roll;
document.getElementById("course").value = s.course;
document.getElementById("marks").value = s.marks;

editIndex = index;

}

document.getElementById("search").addEventListener("input",function(){

let value = this.value.toLowerCase();

let filtered = students.filter(s=>s.name.toLowerCase().includes(value));

renderStudents(filtered);

});

renderStudents();
