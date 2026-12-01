// this function will display the data entered in the form fields
function displayData() {

    var name = document.getElementById("fullName").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    document.getElementById("result").innerHTML =
        "<h3>Signup Details</h3>" +
        "<p>Name: " + name + "</p>" +
        "<p>Email: " + email + "</p>" +
        "<p>Password: " + password + "</p>";

}

// this function will show the hidden details when the "Read More" button is clicked
function showDetails() {
    document.getElementById("moreDetails").style.display = "block";

    document.getElementById("readMoreBtn").style.display = "none";
}

// this function will hide the details when the "Read Less" button is clicked
 var editingRow = null;

        function saveStudent() {
            var name = document.getElementById("studentName").value;
            var age = document.getElementById("studentAge").value;
            var grade = document.getElementById("studentGrade").value;

            var table = document.getElementById("studentTable");
            var row;

            if (editingRow === null) {
                row = table.insertRow();
            } else {
                row = editingRow;
            }

            row.innerHTML =
                "<td>" + name + "</td>" +
                "<td>" + age + "</td>" +
                "<td>" + grade + "</td>" +
                "<td>" +
                "<button onclick='editStudent(this)'>Edit</button>" +
                "<button onclick='deleteStudent(this)'>Delete</button>" +
                "</td>";

            editingRow = null;

            document.getElementById("studentForm").reset();
            document.getElementById("submitBtn").innerHTML = "Add Student";
        }

        function deleteStudent(button) {
            var row = button.parentNode.parentNode;
            row.parentNode.removeChild(row);
        }

        function editStudent(button) {
            editingRow = button.parentNode.parentNode;

            document.getElementById("studentName").value = editingRow.cells[0].innerHTML;
            document.getElementById("studentAge").value = editingRow.cells[1].innerHTML;
            document.getElementById("studentGrade").value = editingRow.cells[2].innerHTML;

            document.getElementById("submitBtn").innerHTML = "Update Student";
        }