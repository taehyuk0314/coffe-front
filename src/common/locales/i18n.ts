import {createI18n} from 'vue-i18n';
import en from '@common/locales/language-pack/en.json';
import ko from '@common/locales/language-pack/ko.json';

const i18n = createI18n({
    legacy: false,
    locale: 'ko',
    fallbackLocale: 'ko',
    messages: {
        en: { ...en },
        ko: { ...ko },
    },
    silentTranslationWarn: true,
    silentFallbackWarn: true,
});

export default i18n;