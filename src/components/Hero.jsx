import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

function Stat({ value, label, delay }) {
  const ref = useRef(null)
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      style={{ textAlign: 'center' }}
    >
      <div style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>
        {value}
      </div>
      <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', marginTop: 4, fontWeight: 400 }}>
        {label}
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const { lang } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" ref={ref} style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      background: 'linear-gradient(135deg, #060d1a 0%, #0f1d3a 40%, #162d50 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <motion.div style={{ position: 'absolute', inset: 0, y, opacity }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.06 }}>
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#fff" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        <div style={{
          position: 'absolute', top: '20%', left: '15%', width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(200,155,60,0.12), transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '10%', right: '10%', width: 300, height: 300,
          background: 'radial-gradient(circle, rgba(200,155,60,0.08), transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
      </motion.div>

      <motion.div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div className="container" style={{ textAlign: 'center', paddingTop: 100, paddingBottom: 60 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(200,155,60,0.1)', border: '1px solid rgba(200,155,60,0.25)',
              padding: '8px 22px', borderRadius: 100, color: 'var(--accent)',
              fontSize: '0.85rem', fontWeight: 500, marginBottom: 28,
            }}
          >
            <motion.span
              animate={{ rotate: [0, 15, 0, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >★</motion.span>
            {t.hero.badge[lang]}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900,
              lineHeight: 1.1, color: '#fff', marginBottom: 8,
            }}
          >
            {t.hero.title1[lang]}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 2rem)', fontWeight: 300,
              background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              marginBottom: 24, letterSpacing: lang === 'en' ? '2px' : 0,
            }}
          >
            {t.hero.title2[lang]}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{
              color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem',
              maxWidth: 620, margin: '0 auto 36px', lineHeight: 1.8,
            }}
          >
            {t.hero.desc[lang]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => scrollTo('services')}
              style={{
                padding: '16px 34px', borderRadius: 14, border: 'none',
                background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                color: 'var(--primary)', fontWeight: 700, fontSize: '1rem',
                cursor: 'pointer', fontFamily: 'inherit',
                boxShadow: '0 4px 25px rgba(200,155,60,0.3)',
              }}
            >
              {t.hero.btnServices[lang]}
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="https://wa.me/966532463786" target="_blank"
              style={{
                padding: '16px 34px', borderRadius: 14, border: 'none',
                background: '#25d366', color: '#fff', fontWeight: 600, fontSize: '1rem',
                cursor: 'pointer', textDecoration: 'none', fontFamily: 'inherit',
                boxShadow: '0 4px 25px rgba(37,211,102,0.3)',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t.hero.btnWhatsApp[lang]}
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="tel:0555813840"
              style={{
                padding: '16px 34px', borderRadius: 14, border: '2px solid rgba(255,255,255,0.2)',
                background: 'transparent', color: '#fff', fontWeight: 600, fontSize: '1rem',
                cursor: 'pointer', textDecoration: 'none', fontFamily: 'inherit',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
              {t.hero.btnCall[lang]}
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            style={{
              display: 'flex', justifyContent: 'center', gap: 'clamp(30px, 8vw, 80px)',
              marginTop: 60, paddingTop: 36,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              flexWrap: 'wrap',
            }}
          >
            <Stat value="+50" label={t.hero.stat1[lang]} delay={0} />
            <Stat value="10+" label={t.hero.stat2[lang]} delay={0.1} />
            <Stat value="+30" label={t.hero.stat3[lang]} delay={0.2} />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
