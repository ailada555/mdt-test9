window.onload = loginLoad;

function loginLoad(){
    document.getElementById("myLogin").onsubmit = checkLogin;
}

function checkLogin(event){
    event.preventDefault(); // ป้องกันเปลี่ยนหน้าโดยอัตโนมัติ

    let inputUser = document.getElementById("username").value;
    let inputPass = document.getElementById("password").value;

    let savedUser = localStorage.getItem("username");
    let savedPass = localStorage.getItem("password");

    if (inputUser === savedUser && inputPass === savedPass) {
        alert("Login successful!");
    } else {
        alert("Incorrect username or password. Please try again.");
    }
}

			