import { motion } from 'framer-motion'
import { useLang } from '../hooks/useLanguage'
import t from '../i18n/translations'

function ContactCard({ icon, title, value, href, color, delay }) {
  const Wrapper = href ? motion.a : motion.div
  return (
    <Wrapper
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-lg)' }}
      style={{
        display: 'flex', alignItems: 'center', gap: 16, padding: '20px 22px',
        background: '#fff', borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--shadow)', cursor: href ? 'pointer' : 'default',
        textDecoration: 'none', color: 'inherit',
      }}
    >
      <div style={{
        width: 48, height: 48, minWidth: 48,
        background: color || 'linear-gradient(135deg, var(--accent), var(--accent-light))',
        borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.2rem', color: color ? '#fff' : 'var(--primary)',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--primary)' }}>{title}</div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 2 }}>{value}</div>
      </div>
    </Wrapper>
  )
}

export default function Contact() {
  const { lang } = useLang()

  const handleSubmit = e => {
    e.preventDefault()
    const fd = new FormData(e.target)
    const name = fd.get('name')
    const phone = fd.get('phone')
    const email = fd.get('email')
    const service = fd.get('service') || ''
    const msg = fd.get('message')
    const waMsg = lang === 'ar'
      ? `مرحباً، أنا *${name}*%0Aرقم هاتفي: *${phone}*%0A${email ? 'البريد: ' + email + '%0A' : ''}الخدمة: *${service || 'غير محدد'}*%0Aرسالتي: ${msg}`
      : `Hello, I'm *${name}*%0AMy phone: *${phone}*%0A${email ? 'Email: ' + email + '%0A' : ''}Service: *${service || 'Not specified'}*%0AMy message: ${msg}`
    window.open(`https://wa.me/966532463786?text=${waMsg}`, '_blank')
  }

  return (
    <section id="contact" className="section" style={{ background: 'var(--light)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 50 }}
        >
          <span className="section-tag">{t.contact.tag[lang]}</span>
          <h2 className="section-title" style={{ maxWidth: 450, margin: '0 auto 12px' }}>
            {t.contact.title[lang]}
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {t.contact.desc[lang]}
          </p>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'start',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ContactCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>}
              title={t.contact.whatsapp[lang]} value="+966 53 246 3786"
              href="https://wa.me/966532463786" color="#25d366" delay={0} />
            <ContactCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>}
              title={t.contact.callUs[lang]} value="0555813840"
              href="tel:0555813840" color="#001ece" delay={0.1} />
            <ContactCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}
              title={t.contact.emailLabel[lang]} value="info@alhalafi.com"
              href="mailto:info@alhalafi.com" delay={0.2} />
            <ContactCard
              icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>}
              title={t.contact.location[lang]} value={t.contact.locationVal[lang]} delay={0.3} />
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              background: '#fff', padding: 36, borderRadius: 'var(--radius)',
              boxShadow: 'var(--shadow)',
            }}
          >
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 24, color: 'var(--primary)' }}>
              {t.contact.formTitle[lang]}
            </h3>
            {['name', 'phone', 'email'].map(field => (
              <div key={field} style={{ marginBottom: 16 }}>
                <input name={field} required={field !== 'email'}
                  placeholder={t.contact[field === 'name' ? 'name' : field === 'phone' ? 'phone' : 'email'][lang]}
                  style={{
                    width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb',
                    borderRadius: 10, fontSize: '0.92rem', fontFamily: 'inherit',
                    background: 'var(--light)', color: 'var(--text)',
                    outline: 'none', transition: '0.3s',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 4px rgba(200,155,60,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            ))}
            <div style={{ marginBottom: 16 }}>
              <select name="service"
                style={{
                  width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb',
                  borderRadius: 10, fontSize: '0.92rem', fontFamily: 'inherit',
                  background: 'var(--light)', color: 'var(--text)', outline: 'none',
                }}
              >
                <option value="">{t.contact.selectService[lang]}</option>
                <option value="Canopies">{t.services.card1.title[lang]}</option>
                <option value="Stairs">{t.services.card2.title[lang]}</option>
                <option value="Sheds">{t.services.card3.title[lang]}</option>
                <option value="Paints">{t.services.card4.title[lang]}</option>
              </select>
            </div>
            <div style={{ marginBottom: 20 }}>
              <textarea name="message" required rows={4}
                placeholder={t.contact.message[lang]}
                style={{
                  width: '100%', padding: '14px 18px', border: '2px solid #e5e7eb',
                  borderRadius: 10, fontSize: '0.92rem', fontFamily: 'inherit',
                  background: 'var(--light)', color: 'var(--text)',
                  outline: 'none', resize: 'vertical', transition: '0.3s',
                }}
                onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 4px rgba(200,155,60,0.1)' }}
                onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none' }}
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: '100%', padding: '16px', border: 'none', borderRadius: 12,
                background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                color: 'var(--primary)', fontWeight: 700, fontSize: '1rem',
                cursor: 'pointer', fontFamily: 'inherit',
                boxShadow: '0 4px 20px rgba(200,155,60,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              {t.contact.send[lang]}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
