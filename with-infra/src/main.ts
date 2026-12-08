export class User {
  email;
  role;
  password;
  isAuthorized;

  constructor(email: string, role: string, password: string) {
    this.email = email;
    this.role = role;
    this.password = password;
    this.isAuthorized = false;
  }
}

export const users = new Map([
  ['login@exam.com', new User('login@exam.com', 'user', '12345678')],
  ['admin@exam.com', new User('admin@exam.com', 'admin', 'secret-key-1234')],
]);

if (typeof window !== 'undefined') {
  const buttonFormSubmit = document.getElementById('submitButton');
  if (buttonFormSubmit) {
    buttonFormSubmit.addEventListener('click', (event) => {
      event.preventDefault();
      const login = (document.getElementById('formInputLogin') as HTMLInputElement)!.value;
      const password = (document.getElementById('formInputPassword') as HTMLInputElement)!.value;
      const errorValidation = validatePassword(password);
      if (errorValidation != '') {
        console.log('Invalid format password');
      } else {
        const user = users.get(login);
        if (!user) {
          console.log('Error authorized');
        } else {
          if (user.password == password) {
            user.isAuthorized = true;
            const checkBox = document.getElementById('save_session-checkbox') as HTMLInputElement;
            if (checkBox.checked) {
              saveSession(user);
            }
            const followText = document.getElementById('follow-text');
            followText!.textContent = `С возвращением, ${user.email}`;
            console.log(
              `User with email: ${user.email} and role: ${user.role} authorized successfully`,
            );
          } else {
            console.log('Error login');
          }
        }
      }
    });
  }
}

export function validatePassword(password: string) {
  if (password.length < 8 || password.length > 32) {
    return 'Длина пароля должна быть от 8 до 32 символов';
  }

  if (!/\d/.test(password) || !/\p{L}/u.test(password)) {
    return 'В пароле должна быть хотя бы одна буква и хотя бы одна цифра';
  }

  return '';
}

export function saveSession(user: User) {
  const sessionData = {
    email: user.email,
    timestamp: Date.now(),
  };
  localStorage.setItem('userSession', JSON.stringify(sessionData));
}

export function checkAutoLogin() {
  const savedSession = localStorage.getItem('userSession');

  if (savedSession) {
    const sessionData = JSON.parse(savedSession);

    const EXPIRED_AT = 5 * 60 * 1000;
    const isExpired = Date.now() - sessionData.timestamp > EXPIRED_AT;

    if (isExpired) {
      localStorage.removeItem('userSession');
    } else {
      const user = users.get(sessionData.email);
      if (user) {
        user.isAuthorized = true;
        const followText = document.getElementById('follow-text');
        if (followText) {
          followText.textContent = `С возвращением, ${user.email}`;
        }
      }
    }
  }
}

checkAutoLogin();
