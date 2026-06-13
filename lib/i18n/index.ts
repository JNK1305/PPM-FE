import { en } from './en'
import { hi } from './hi'
import { mr } from './mr'
import { Language, defaultLanguage } from './config'

const translations = {
  en,
  hi,
  mr,
}

export const getTranslation = (lang: Language) => {
  return translations[lang] || translations[defaultLanguage]
}

export const useTranslation = (lang: Language) => {
  return getTranslation(lang)
}

export type { Language }
export { defaultLanguage }
