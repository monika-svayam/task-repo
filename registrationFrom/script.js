document.getElementById("form").addEventListener("submit", function (e) {

    e.preventDefault();

    //  alert("Form Submit Triggered");

    let name = document.getElementById("Name").value
    let email = document.getElementById("email").value
    let phone = document.getElementById("phone").value
    let password = document.getElementById("password").value
    let confirm = document.getElementById("confirm").value
    let city = document.getElementById("city").value



    let valid = true;

    if (name == "") {
        document.getElementById("nameError").innerText = "Name required";
        valid = false
    }
    else {
        document.getElementById("nameError").innerText = "";
    }


    let emailPatt = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPatt.test(email)) {
        document.getElementById("emailError").innerText = "Invalid Email formate"
        valid = false;
    }
    else {
        document.getElementById("emailError").innerText = "";
    }


    if (phone.length != 10) {
        document.getElementById("phoneError").innerText = "phn must be 10 digit";
        valid = false
    }
    else {
        document.getElementById("phoneError").innerText = "";
    }


    if (password == "") {
        document.getElementById("passError").innerText = "password Required";
        valid = false
    }
    else {
        document.getElementById("passError").innerText = "";
    }



    if (password !== confirm) {
        document.getElementById("confirmError").innerText = "password not match";
        valid = false
    }
    else {
        document.getElementById("confirmError").innerText = "";
    }


    if (city == "") {
        document.getElementById("cityError").innerText = "Select city";
        valid = false
    }
    else {
        document.getElementById("cityError").innerText = "";
    }






    if (valid) {
        alert("Form Submitted Successfully");
    }
})