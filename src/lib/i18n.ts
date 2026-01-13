import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18N_RESOURCES } from './constants';

i18n
  .use(initReactI18next)
  .init({
    resources: I18N_RESOURCES,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
