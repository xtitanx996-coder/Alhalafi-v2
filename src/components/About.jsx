import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

function Feature({ text, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '12px 18px', background: '#f5f3ef',
        borderRadius: 10, fontWeight: 500, fontSize: '0.92rem',
      }}
    >
      <span style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>✦</span>
      {text}
    </motion.div>
  )
}

export default function About() {
  const { lang } = useLang()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section" style={{ background: '#fff' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60,
          alignItems: 'center',
        }}>
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative', borderRadius: 'var(--radius)', overflow: 'hidden',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <img src="hero.webp" alt="أرجاء الشرقية"
              style={{ width: '100%', height: 480, objectFit: 'cover' }} />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              style={{
                position: 'absolute', bottom: 24, left: lang === 'ar' ? 'auto' : 24,
                right: lang === 'ar' ? 24 : 'auto',
                background: 'rgba(6,13,26,0.85)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: '16px 24px', borderRadius: 14, color: '#fff',
              }}
            >
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>10+</div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                {lang === 'ar' ? 'سنوات من الخبرة' : 'Years of Experience'}
              </div>
            </motion.div>
          </motion.div>

          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-tag"
            >{t.about.tag[lang]}</motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="section-title"
            >{t.about.title[lang]}</motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: 8 }}
            >{t.about.desc1[lang]}</motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              style={{ color: 'var(--text-muted)', fontSize: '1.02rem', lineHeight: 1.8, marginBottom: 24 }}
            >{t.about.desc2[lang]}</motion.p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Feature text={t.about.feat1[lang]} delay={0.3} />
              <Feature text={t.about.feat2[lang]} delay={0.35} />
              <Feature text={t.about.feat3[lang]} delay={0.4} />
              <Feature text={t.about.feat4[lang]} delay={0.45} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
