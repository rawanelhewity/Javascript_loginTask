let card = document.createElement("div");
card.style.cssText = `
  background-color: #fff;
  border-radius: 5px;
  padding: 20px;
  border: solid 1px gray;
  margin: 50px auto;
  width: 400px;
`;

let title = document.createElement("h2");
title.textContent = "User Login";
title.style.cssText = `
  text-align: center;
  margin-bottom: 20px;
  color: #383838ff;
`;

let form = document.createElement("form");
form.style.cssText = `
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

// =====> Username
let usernameGroup = document.createElement("div");
usernameGroup.style.display = "flex";
usernameGroup.style.flexDirection = "column";
let usernameLabel = document.createElement("label");
usernameLabel.textContent = "Username:";
let usernameInput = document.createElement("input");
usernameInput.placeholder = "Enter your username...";
usernameInput.type = "text";
usernameInput.style.cssText = `
  font-size: 14px;
  padding: 10px;
  border: 1px solid gray;
  border-radius: 5px;
`;
usernameGroup.append(usernameLabel, usernameInput);

// =====> Password
let passwordGroup = document.createElement("div");
passwordGroup.style.display = "flex";
passwordGroup.style.flexDirection = "column";
let passwordLabel = document.createElement("label");
passwordLabel.textContent = "Password:";
let passwordInput = document.createElement("input");
passwordInput.type = "password";
passwordInput.placeholder = "At least 4 characters";
passwordInput.style.cssText = `
  font-size: 14px;
  padding: 10px;
  border: 1px solid gray;
  border-radius: 5px;
`;
passwordGroup.append(passwordLabel, passwordInput);

// =====> Login button
let button = document.createElement("button");
button.type = "submit";
button.textContent = "Log in";
button.style.cssText = `
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 12px;
  font-size: 16px;
`;

// =====> error messages container
let errorList = document.createElement("ul");
errorList.style.cssText = `
  margin-top: 20px;
  color: red;
  font-size: 14px;
`;

form.append(usernameGroup, passwordGroup, button);
card.append(title, form, errorList);
document.body.appendChild(card);

let users = [
  { username: "rawan", password: "1234" },
  { username: "ahmed", password: "5678" },
  { username: "sara", password: "abcd" },
];

if (!localStorage.getItem("users")) {
  localStorage.setItem("users", JSON.stringify(users));
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  errorList.innerHTML = "";

  let errors = [];

  // ===> validation
  if (usernameInput.value.trim() === "") {
    errors.push("Username cannot be empty");
  }

  if (passwordInput.value.length < 4) {
    errors.push("Password should be at least 4 characters long");
  }

  if (errors.length > 0) {
    errors.forEach((msg) => {
      let li = document.createElement("li");
      li.textContent = msg;
      errorList.appendChild(li);
    });
    return;
  }

  let savedUsers = JSON.parse(localStorage.getItem("users"));

  let foundUser = savedUsers.find(
    (u) =>
      u.username === usernameInput.value.trim() &&
      u.password === passwordInput.value
  );

  if (foundUser) {
    window.location.href = "products.html";
  } else {
    let li = document.createElement("li");
    li.textContent = "Invalid username or password!";
    errorList.appendChild(li);
  }
});
