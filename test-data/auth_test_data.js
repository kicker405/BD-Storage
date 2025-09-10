import { LANG, SUBPATHS } from '../config/urls-сonfig/urls';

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
  {title: 'Input form "Регистрация BD Storage" works', testData: signUpTestData, url: `${LANG.RU}${SUBPATHS.SIGN_IN}`},
  {title: 'Sign up form does not redirect you if "Email" field was not filled', testData: ["", ...signUpTestData.slice(1)], url: `${LANG.RU}${SUBPATHS.SIGN_UP}`},
  {title: 'Sign up form does not redirect you if "Password" field was not filled', testData: [...signUpTestData.slice(0, 4), "", ""], url: `${LANG.RU}${SUBPATHS.SIGN_UP}`},
  {title: 'Sign up form redirects you if filled only "Email","Password" and "Confirm password"', testData: [...signUpTestData.slice(0, 1), "", "","", ...signUpTestData.slice(4)], url: `${LANG.RU}${SUBPATHS.SIGN_IN}`},
  {title: 'Sign up form does not redirect you if filled only "Email" and "Password"', testData: [...signUpTestData.slice(0, 1), "", "","", ...signUpTestData.slice(4,5), ""], url: `${LANG.RU}${SUBPATHS.SIGN_UP}`},
  {title: 'Input form "Войти в BD Storage" works', testData: signInTestData, url: "/ru"},
]