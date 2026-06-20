import React, { createContext, useContext, useState } from 'react';
import { translations, LangKey, TranslationKey } from '../i18n/translations';

type LanguageContextType = {
  lang: LangKey;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggleLang: () => {},
  t: (key) => translations.en[key],
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<LangKey>('en');
  const toggleLang = () => setLang((l) => (l === 'en' ? 'ja' : 'en'));
  const t = (key: TranslationKey) => translations[lang][key];
  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

export async function translateText(text: string, targetLang: LangKey): Promise<string> {
  const langpair = `autodetect|${targetLang}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langpair}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.responseData?.translatedText ?? text;
}
