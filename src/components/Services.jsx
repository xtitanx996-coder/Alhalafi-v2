import { motion } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

const icons = [
  <svg key="0" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></svg>,
  <svg key="1" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 20h12M6 4h12M6 4v16M18 4v16M10 8h4M10 12h4M10 16h4"/></svg>,
  <svg key="2" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18M3 7v14M3 7l9-5 9 5M3 7l9 5M21 7v14M9 12h6M9 16h6"/></svg>,
  <svg key="3" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 21h10M12 3v18M3 7h18M3 7l2 12M21 7l-2 12"/></svg>,
]

const cards = [
  { key: 'card1', icon: 0 },
  { key: 'card2', icon: 1 },
  { key: 'card3', icon: 2 },
  { key: 'card4', icon: 3 },
]

export default function Services() {
  const { lang } = useLang()

  return (
    <section id="services" className="section" style={{ background: 'var(--light)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 50 }}
        >
          <span className="section-tag">{t.services.tag[lang]}</span>
          <h2 className="section-title" style={{ maxWidth: 600, margin: '0 auto 12px' }}>
            {t.services.title[lang]}
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {t.services.desc[lang]}
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 24,
        }}>
          {cards.map(({ key, icon }, i) => {
            const card = t.services[key]
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                style={{
                  background: '#fff', borderRadius: 'var(--radius)',
                  padding: '36px 28px', boxShadow: 'var(--shadow)',
                  cursor: 'default', position: 'relative', overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ background: 'linear-gradient(135deg, rgba(200,155,60,0.1), rgba(200,155,60,0.03))' }}
                  whileHover={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-light))' }}
                  style={{
                    width: 60, height: 60, borderRadius: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--accent)', marginBottom: 20,
                    transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {icons[icon]}
                </motion.div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 10, color: 'var(--primary)' }}>
                  {card.title[lang]}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  {card.desc[lang]}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
                  {card.tags?.map((tag, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.03 }}
                      style={{
                        background: 'var(--light)', padding: '4px 14px',
                        borderRadius: 50, fontSize: '0.75rem', color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >{tag}</motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
