class User {
  email;
  role;
  password;

  constructor(email, role, password) {
    this.email = email;
    this.role = role;
    this.password = password;
  }
}

const userAdmin = new User("admin@exam.com", "admin", "secret-key-1234");

const users = new Map([
  ["login@exam.com", new User("login@exam.com", "user", "12345678")],
  ["admin@exam.com", new User("admin@exam.com", "admin", "secret-key-1234")],
]);

const form = document.getElementById("loginForm");
const buttonFormSubmit = document.getElementById("submitButton");

buttonFormSubmit.addEventListener("click", () => {
  login = document.getElementById("formInputLogin").value;
  password = document.getElementById("formInputPassword").value;
  errorValidation = validatePassword(password);
  if (errorValidation != "") {
    console.log("Invalid format password");
  } else {
    user = users.get(login);
    if (!user) {
      console.log("Error authorized");
    } else {
      if (user.password == password) {
        console.log(
          `User with email: ${user.email} and role: ${user.role} authorized successfully`,
        );
      } else {
        console.log("Error login");
      }
    }
  }
});

function validatePassword(password) {
  if (password.length < 8 || password.length > 32) {
    return "Длина пароля должна быть от 8 до 32 символов";
  }

  if (!/\d/.test(password) || !/\p{L}/u.test(password)) {
    return "В пароле должна быть хотя бы одна буква и хотя бы одна цифра";
  }

  return "";
}
