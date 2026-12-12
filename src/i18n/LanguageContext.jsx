import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from './en';
import ps from './ps';

// ============================================================
// LANGUAGE SWITCHER (English / پښتو)
// - All website text lives in en.js (English) and ps.js (Pashto).
// - Components read the current text with:  const { t } = useLanguage();
//   then use e.g. t.nav.home, t.home.heroTitle, ...
// - The visitor's choice is saved in localStorage, so it stays
//   after reloading the page. First visit = English.
// - Pashto also switches the whole page to right-to-left (RTL).
// ============================================================

const dictionaries = { en, ps };
const STORAGE_KEY = 'pcbo-language';

// Default value (English) also keeps components safe if they are
// ever rendered without the provider, e.g. in tests.
const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: en,
});

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ps' || saved === 'en') return saved;
  } catch (error) {
    // localStorage can be blocked in some browsers; English is fine.
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);
  const t = dictionaries[lang] || en;

  useEffect(() => {
    const isPashto = lang === 'ps';
    document.documentElement.lang = isPashto ? 'ps' : 'en';
    document.documentElement.dir = isPashto ? 'rtl' : 'ltr';
    document.title = t.common.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.common.metaDescription);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Saving is best-effort only; the switch still works without it.
    }
  }, [lang, t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

// Helper: fill the {year} placeholder in copyright lines.
export function withYear(text) {
  return text.replace('{year}', String(new Date().getFullYear()));
}
