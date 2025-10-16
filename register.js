window.onload = pageLoad;

function pageLoad() {
    const form = document.getElementById("myRegister");
    form.onsubmit = validateForm;
}

function validateForm() {
    let form = document.forms["myRegister"];
    let errMsg = document.getElementById("errormsg");

    let firstname = form["firstname"].value;
    let lastname = form["lastname"].value;
    let gender = form["gender"].value;
    let bday = form["bday"].value;
    let email = form["email"].value;
    let username = form["username"].value;
    let password = form["password"].value;
    let retype = form["retype"].value;

    if (!firstname || !lastname || !gender || !bday || !email || !username || !password || !retype) {
        errMsg.textContent = "Please fill in all required fields.";
        return false;
    }

    if (password !== retype) {
        errMsg.textContent = "Passwords do not match.";
        return false;
    }

    // บันทึก username และ password ลงใน localStorage
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    
    return true; // ไป login.html
}