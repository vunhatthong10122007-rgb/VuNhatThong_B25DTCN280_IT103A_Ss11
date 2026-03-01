let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];

let nextId = 5;
let choice;

function createStudent() {
  let name = prompt("Enter name:");
  let age = +prompt("Enter age:");
  let gpa = +prompt("Enter GPA:");
  let status = prompt("Enter status (active/inactive):");

  let newStudent = {
    id: nextId++,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };

  students.push(newStudent);
  alert(
    `Created:\nID:${newStudent.id} | Name:${newStudent.name} | Age:${newStudent.age} | GPA:${newStudent.gpa} | Status:${newStudent.status}`,
  );
}

function readStudents() {
  if (students.length === 0) {
    alert("No students.");
    return;
  }

  let result = "";
  for (let s of students) {
    result += `ID:${s.id} | Name:${s.name} | Age:${s.age} | GPA:${s.gpa} | Status:${s.status}\n`;
  }
  alert(result);
}

function filterGpa() {
  let found = students.filter((s) => s.gpa > 8);

  if (found.length === 0) {
    alert("No scholarship students.");
    return;
  }

  let result = "";
  for (let s of found) {
    result += `ID:${s.id} | Name:${s.name} | GPA:${s.gpa}\n`;
  }
  alert(result);
}

function updateStudent() {
  let id = +prompt("Enter ID to update:");
  let student = students.find((s) => s.id === id);

  if (!student) {
    alert("Student not found.");
    return;
  }

  let newName = prompt("New name (leave blank to skip):");
  let newGpa = prompt("New GPA (leave blank to skip):");

  if (newName) student.name = newName;
  if (newGpa) student.gpa = +newGpa;

  alert("Updated successfully.");
}

function deleteStudent() {
  let id = +prompt("Enter ID to delete:");
  let index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    alert("Student not found.");
    return;
  }

  students.splice(index, 1);
  alert("Deleted successfully.");
}

function complianceCheck() {
  let hasMinor = false;
  let allActive = true;

  for (let s of students) {
    if (s.age < 18) hasMinor = true;
    if (s.status !== "active") allActive = false;
  }

  alert(`Has student under 18: ${hasMinor}\nAll students active: ${allActive}`);
}

function academicStatistics() {
  if (students.length === 0) {
    alert("No data.");
    return;
  }

  let total = 0;
  let highest = students[0];
  let lowest = students[0];

  for (let s of students) {
    total += s.gpa;
    if (s.gpa > highest.gpa) highest = s;
    if (s.gpa < lowest.gpa) lowest = s;
  }

  let avg = total / students.length;

  alert(
    `Total: ${students.length}
Average GPA: ${avg.toFixed(2)}
Highest: ${highest.name} (${highest.gpa})
Lowest: ${lowest.name} (${lowest.gpa})`,
  );
}

function dataNormalization() {
  let result = "";

  for (let s of students) {
    result += `ID:${s.id} | Name:${s.name.toUpperCase()} | GPA:${s.gpa}\n`;
  }

  alert(result);
}

do {
  choice = +prompt(
    "======STUDENT MENEGEMENT SYSTEM======\n" +
      "1.Create Student \n" +
      "2.Read All Students \n" +
      "3.Filter Scholarship Candidates \n" +
      "4.Update Student Profile \n" +
      "5.Delete Record \n" +
      "6.Compliance Verification \n" +
      "7.Academic Statistics \n" +
      "8.Data Normalization \n" +
      "0.Exit\n" +
      "==================================\n" +
      "Enter your choice:",
  );

  switch (choice) {
    case 1:
      createStudent();
      break;
    case 2:
      readStudents();
      break;
    case 3:
      filterGpa();
      break;
    case 4:
      updateStudent();
      break;
    case 5:
      deleteStudent();
      break;
    case 6:
      complianceCheck();
      break;
    case 7:
      academicStatistics();
      break;
    case 8:
      dataNormalization();
      break;
    case 0:
      alert("Exit program");
      break;
    default:
      alert("Invalid choice");
  }
} while (choice !== 0);
