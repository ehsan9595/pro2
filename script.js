const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", registerUser);

async function registerUser() {

    let userName = nameInput.value;
    let userEmail = email.value;

    message.textContent = "Loading...";

    let response = await fetch("https://jsonplaceholder.typicode.com/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: userName,
            email: userEmail
        })
    });

    let data = await response.json();

    console.log(data);

    if (response.ok) {
        message.textContent = "User registered successfully!";
    } else {
        message.textContent = "Registration failed!";
    }
}