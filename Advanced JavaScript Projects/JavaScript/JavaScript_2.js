//function to validate a form
function validateForm() {
    let x = document.forms["contact"]["fName"].value;
    let y = document.forms["contact"]["lName"].value;
    let z = document.forms["contact"]["neighborhood"].value;
    if (x == "" || y == "" || z == "") {
        alert("Please fill out all fields before submitting.")
        return false;
    }
}