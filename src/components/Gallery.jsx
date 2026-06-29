import { motion } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

export default function Gallery() {
  const { lang } = useLang()

  return (
    <section id="gallery" className="section" style={{ background: '#fff' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 50 }}
        >
          <span className="section-tag">{t.gallery.tag[lang]}</span>
          <h2 className="section-title" style={{ maxWidth: 500, margin: '0 auto 12px' }}>
            {t.gallery.title[lang]}
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {t.gallery.desc[lang]}
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: 16,
        }}>
          {t.gallery.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              style={{
                position: 'relative', borderRadius: 14, overflow: 'hidden',
                aspectRatio: '4/3', cursor: 'pointer',
                boxShadow: 'var(--shadow)',
              }}
            >
              <img src={item.img} alt={item.label[lang]}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(6,13,26,0.8), transparent)',
                  display: 'flex', alignItems: 'flex-end', padding: 20,
                }}
              >
                <motion.span
                  initial={{ y: 10, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  style={{ color: '#fff', fontWeight: 600, fontSize: '0.9rem' }}
                >
                  {item.label[lang]}
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
