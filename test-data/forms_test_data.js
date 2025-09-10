import { LANG, PATHS, SUBPATHS } from '../config/urls-сonfig/urls';

export const formsTestData = [
  {
    title: 'History users page form works',
    pageUrl: `${LANG.RU}${PATHS.HISTORY}`,
    testArr: ["big", 'ООО "Бурсервис"', "madium", 'small"']
  },
  {
    title: 'Manage users page form works',
    pageUrl: `${LANG.RU}${PATHS.USERS}`,
    testArr: ["vladislav_riz05@mail.ru", "Риз В О", "Гость", 'ООО "Бурсервис"']
  },
  {
    title: 'Company add-form works',
    pageUrl: `${LANG.RU}${PATHS.COMPANIES}${SUBPATHS.NEW}`,
    testArr: ["Бурочок", "Риз В О", "8982404332", 'Цифровые решения']
  },
]