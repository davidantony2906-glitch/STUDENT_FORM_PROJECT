// -------------------------------------------------
// Student Form – add / delete rows
// -------------------------------------------------

var form = document.getElementById("studentForm");
var studentRows = document.getElementById("studentRows");

// 1️⃣ Read the form when the user clicks Save.
form.onsubmit = function (event) {
  event.preventDefault(); // keep the page from reloading

  var studentName = document.getElementById("studentName").value;
  var age = document.getElementById("age").value;
  var course = document.getElementById("course").value;
  var gender = document.querySelector('input[name="gender"]:checked').value;
  var email = document.getElementById("email").value;

  addStudent(studentName, age, course, gender, email);
  form.reset(); // clear the form for the next entry
};

// 2️⃣ Create one row and fill in each cell.
function addStudent(studentName, age, course, gender, email) {
  var row = studentRows.insertRow();

  row.insertCell().textContent = studentName;
  row.insertCell().textContent = age;
  row.insertCell().textContent = course;
  row.insertCell().textContent = gender;
  row.insertCell().textContent = email;

  // 3️⃣ Delete‑button that removes only its own row
  var deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "deleteButton";
  deleteButton.onclick = function () {
    row.remove();
  };

  row.insertCell().appendChild(deleteButton);
}

// 4️⃣ Two sample students so the table isn’t empty on first load
addStudent("Amal", 22, "PYTHON", "Male", "Amal@gmail.com");
addStudent("yosuva", 23, "JavaScript", "Male", "yosuva@gmail.com");