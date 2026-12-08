import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { LANGUAGE_KEY, translate } from '@/i18n/messages';
import type { Language } from '@/i18n/messages';

type LanguageContextValue = { language: Language; setLanguage: (value: Language) => void; t: (message: string, values?: Record<string, string | number>) => string };
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: PropsWithChildren) {
  const [language, updateLanguage] = useState<Language>('en');
  const chosen = useRef(false);
  const writes = useRef<Promise<unknown>>(Promise.resolve());
  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(LANGUAGE_KEY).then((saved) => {
      if (active && !chosen.current && (saved === 'en' || saved === 'sq')) updateLanguage(saved);
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);
  const setLanguage = useCallback((value: Language) => {
    chosen.current = true;
    updateLanguage(value);
    // Serialize quick switches so an older write cannot overwrite the last choice.
    writes.current = writes.current.then(() => AsyncStorage.setItem(LANGUAGE_KEY, value)).catch(() => undefined);
  }, []);
  const value = useMemo(() => ({ language, setLanguage, t: (message: string, values?: Record<string, string | number>) => translate(message, language, values) }), [language, setLanguage]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage requires LanguageProvider.');
  return value;
}
