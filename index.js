
let form = document.getElementById("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let loginemail = document.getElementById("email").value;
    let loginpassword = document.getElementById("password").value

    if (loginemail == "") {
        document.getElementById("emailErrMsg").innerText = "email is empty"
        document.getElementById("emailErrMsg").style.display = "block"
    }
    else {
        document.getElementById("emailErrMsg").style.display = "none"
    }
    if (loginpassword == "") {
        document.getElementById("passErrMsg").innerText = "password is empty"
        document.getElementById("passErrMsg").style.display = "block"
    }
    else {
        document.getElementById("passErrMsg").style.display = "none"
    }
    
})

let loginpassword = document.getElementById("password")


let locked = document.getElementById("checkPassword")

locked.addEventListener("click", () => {

    if (locked.classList.contains("fa-eye") && loginpassword.value != "") {
        locked.classList.remove("fa-eye")
        locked.classList.add("fa-eye-slash")
        loginpassword.type = "text"
    } else {
        locked.classList.remove("fa-eye-slash")
        locked.classList.add("fa-eye")
        loginpassword.type = "password"
    }
})