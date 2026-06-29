import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

const navItems = ['home', 'about', 'services', 'gallery', 'contact']

export default function Header() {
  const { lang, toggleLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      navItems.forEach(id => {
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop - 200
          if (window.scrollY >= top) setActive(id)
        }
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = lang
    document.body.className = lang === 'en' ? 'en' : ''
  }, [lang])

  const scrollTo = id => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '10px 0' : '18px 0',
          background: scrolled
            ? 'rgba(6, 13, 26, 0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(1.4)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <motion.div
            onClick={() => scrollTo('hero')}
            style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
            whileHover={{ scale: 1.02 }}
          >
            <img src="logo.jpg" alt="أرجاء الشرقية"
              style={{ width: 44, height: 44, borderRadius: '50%', border: '2px solid var(--accent)', objectFit: 'cover' }} />
            <div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: '1.1rem', lineHeight: 1.2 }}>
                {lang === 'ar' ? 'أرجاء الشرقية' : 'Arjaa Al Sharqia'}
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '1px', fontWeight: 500 }}>
                {lang === 'ar' ? 'مظلات وسواتر الدمام' : 'Dammam Canopies & Screens'}
              </div>
            </div>
          </motion.div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {navItems.map(id => (
              <motion.button
                key={id}
                onClick={() => scrollTo(id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  background: active === id ? 'rgba(255,255,255,0.1)' : 'transparent',
                  border: 'none', color: active === id ? '#fff' : 'rgba(255,255,255,0.7)',
                  padding: '8px 18px', borderRadius: 10, cursor: 'pointer',
                  fontSize: '0.9rem', fontWeight: active === id ? 600 : 400,
                  fontFamily: 'inherit', transition: 'all 0.3s',
                }}
              >
                {t.nav[id][lang]}
              </motion.button>
            ))}

            <motion.button
              onClick={toggleLang}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              style={{
                background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                color: '#fff', padding: '8px 14px', borderRadius: 10, cursor: 'pointer',
                fontSize: '0.8rem', fontWeight: 700, fontFamily: 'inherit',
                marginLeft: lang === 'ar' ? 0 : 8, marginRight: lang === 'en' ? 0 : 8,
              }}
            >
              {lang === 'ar' ? 'EN' : 'AR'}
            </motion.button>
          </nav>

          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            style={{
              display: 'none', flexDirection: 'column', gap: 5, cursor: 'pointer',
              background: 'none', border: 'none', padding: 5,
            }}
            className="mobile-hamburger"
          >
            <span style={{ width: 26, height: 2.5, background: '#fff', borderRadius: 2, display: 'block' }} />
            <span style={{ width: 26, height: 2.5, background: '#fff', borderRadius: 2, display: 'block' }} />
            <span style={{ width: 26, height: 2.5, background: '#fff', borderRadius: 2, display: 'block' }} />
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: lang === 'ar' ? 300 : -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: lang === 'ar' ? 300 : -300 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed', top: 0, [lang === 'ar' ? 'right' : 'left']: 0,
              bottom: 0, width: '75%', maxWidth: 320,
              background: 'rgba(6,13,26,0.98)', backdropFilter: 'blur(20px)',
              zIndex: 999, padding: '100px 30px 30px',
              borderLeft: lang === 'ar' ? '1px solid rgba(255,255,255,0.06)' : 'none',
              borderRight: lang === 'en' ? '1px solid rgba(255,255,255,0.06)' : 'none',
            }}
          >
            {navItems.map((id, i) => (
              <motion.button
                key={id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(id)}
                style={{
                  display: 'block', width: '100%', textAlign: lang === 'ar' ? 'right' : 'left',
                  background: 'none', border: 'none', color: active === id ? 'var(--accent)' : 'rgba(255,255,255,0.7)',
                  padding: '14px 0', fontSize: '1.1rem', fontWeight: active === id ? 700 : 400,
                  cursor: 'pointer', fontFamily: 'inherit',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                {t.nav[id][lang]}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {menuOpen && (
        <div onClick={() => setMenuOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 998 }} />
      )}

      <style>{`
        @media (max-width: 768px) {
          header nav { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
