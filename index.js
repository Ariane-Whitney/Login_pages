function login() {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("pswd");
  const message = document.getElementById("message");

  const name = nameInput.value;
  const email = emailInput.value;
  const password = passwordInput.value;

  message.textContent = "";
  message.style.color = "red";

  if (name === "" || email === "" || password === "") {
    message.textContent = "Please fill in all fields";
    return;
  }

  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters";
    return;
  }


  localStorage.setItem("name", name);
  localStorage.setItem("email", email);
  localStorage.setItem("password", password);
 
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
 
  message.style.color = "green";
  message.textContent = "Login successful! Data saved ✅";
  console.log("Saved data:", localStorage);
}
