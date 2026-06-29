import { createContext, useContext, useState, useCallback, createElement } from 'react'

const LangContext = createContext()

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('alhalafi-lang') || 'ar')

  const toggleLang = useCallback(() => {
    setLang(prev => {
      const next = prev === 'ar' ? 'en' : 'ar'
      localStorage.setItem('alhalafi-lang', next)
      return next
    })
  }, [])

  return createElement(LangContext.Provider, { value: { lang, toggleLang } }, children)
}

export function useLang() {
  return useContext(LangContext)
}
