const signUpTestData = [
    "valid.email@example.com",
    "Иванов Иван",
    "Valid description",
    "Valid Company",
    "ValidPass123!",
    "ValidPass123!",
  ];

const signInTestData = [
  'valid.email@example.com',
  'ValidPass123!'
]

export const authTestData = [
  {title: 'Input form "Регистрация BD Storage" works', testData: signUpTestData, url: "/ru/users/sign_in"},
  {title: 'Sign up form does not redirect you if "Email" field was not filled', testData: ["", ...signUpTestData.slice(1)], url: "/ru/users/sign_up"},
  {title: 'Sign up form does not redirect you if "Password" field was not filled', testData: [...signUpTestData.slice(0, 4), "", ""], url: "/ru/users/sign_up"},
  {title: 'Sign up form redirects you if filled only "Email","Password" and "Confirm password"', testData: [...signUpTestData.slice(0, 1), "", "","", ...signUpTestData.slice(4)], url: "/ru/users/sign_in"},
  {title: 'Sign up form does not redirect you if filled only "Email" and "Password"', testData: [...signUpTestData.slice(0, 1), "", "","", ...signUpTestData.slice(4,5), ""], url: "/ru/users/sign_up"},
  {title: 'Input form "Войти в BD Storage" works', testData: signInTestData, url: "/ru"},
]