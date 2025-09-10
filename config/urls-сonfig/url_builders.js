import { PROTOCOL, DOMAINS, LANG } from './urls'

export const buildViewdUrl = (lang = LANG.RU, path = '', subpath = '') => {
  return `${PROTOCOL}${DOMAINS.VIEWD}${lang}${path}${subpath}`;
};