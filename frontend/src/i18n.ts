import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// 🗂️ Import all translation files
import en from './locales/en/translation.json'
import hn from './locales/hi/translation.json'
import mr from './locales/mr/translation.json'
import gj from './locales/gj/translation.json'
import pn from './locales/pn/translation.json'
import bg from './locales/bg/translation.json'
import tm from './locales/tm/translation.json'
import tg from './locales/tg/translation.json'
import kn from './locales/kn/translation.json'
import ml from './locales/ml/translation.json'
import od from './locales/od/translation.json'


// 🌍 Add all languages to resources
const resources = {
	en: { translation: en },
	hn: { translation: hn },
	mr: { translation: mr },
	gj: { translation: gj },
	pn: { translation: pn },
	bg: { translation: bg },
	tm: { translation: tm },
	tg: { translation: tg },
	kn: { translation: kn },
	ml: { translation: ml },
	od: { translation: od },
}

i18n.use(initReactI18next).init({
	resources,
	lng: 'en', // default language
	fallbackLng: 'en',
	interpolation: {
		escapeValue: false,
	},
})

export default i18n
