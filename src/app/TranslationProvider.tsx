'use client';
import React, { createContext, useContext } from 'react';
import enMessages from '../locales/en.json';

type TranslationMessages = typeof enMessages;

const TranslationContext = createContext<{
  t: (key: string) => string;
}>({
  t: (key: string) => key,
});

function getNestedValue(obj: any, path: string): string {
  return path.split('.').reduce((o, i) => o?.[i], obj) || path;
}

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const t = (key: string) => getNestedValue(enMessages, key);

  return (
    <TranslationContext.Provider value={{ t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslations(namespace?: string) {
  const context = useContext(TranslationContext);
  
  if (!context) {
    throw new Error('useTranslations must be used within TranslationProvider');
  }

  const t = (key: string) => {
    const fullKey = namespace ? `${namespace}.${key}` : key;
    return context.t(fullKey);
  };

  return t;
}
