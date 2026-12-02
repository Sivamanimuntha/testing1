document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    let message = document.getElementById("message");

    if (name === "" || email === "" || password === "") {
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Registration Successful!";
    console.log("This is dev branch")
    console.log("hdbcxbckjcbjkbkjxb ")
    console.log("hdbcxbckjcbjkbkjxb ")

});