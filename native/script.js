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

const user = new User("login@exam.com", "user", "12345678");
const userAdmin = new User("admin@exam.com", "admin", "secret-key-1234");

const users = new Map([
  [user.email, user],
  [userAdmin.email, userAdmin],
]);
