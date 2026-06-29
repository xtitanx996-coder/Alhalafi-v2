import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LangProvider, useLang } from './hooks/useLanguage'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'

function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1200)
    return () => clearTimeout(t)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: '#060d1a', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: 16,
          }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 48, height: 48, borderRadius: '50%',
              border: '3px solid rgba(200,155,60,0.15)',
              borderTopColor: 'var(--accent)',
            }}
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ color: 'var(--accent)', fontWeight: 300, fontSize: '0.9rem', letterSpacing: 2 }}
          >
            أرجاء الشرقية
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function AppContent() {
  const { lang } = useLang()

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.body.className = lang === 'en' ? 'en' : ''
  }, [lang])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
    >
      <Header />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
      <FloatingButtons />
    </motion.div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <Loader />
      <AppContent />
    </LangProvider>
  )
}
