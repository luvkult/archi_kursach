import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Floating3D from '../components/Floating3D'
import './Contact.css'

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'info@landscape-arch.ru',
    link: 'mailto:info@landscape-arch.ru',
  },
  {
    icon: Phone,
    title: 'Телефон',
    value: '+7 (495) 123-45-67',
    link: 'tel:+74951234567',
  },
  {
    icon: MapPin,
    title: 'Адрес',
    value: 'Москва, ул. Садовая, 10',
    link: '#',
  },
]

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    setIsSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })
    
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <PageTransition>
      <div className="contact-page">
      <section className="contact-hero">
        <Floating3D type="sphere" position={{ top: '30%', right: '8%' }} delay={0} />
        <Floating3D type="cube" position={{ bottom: '25%', left: '5%' }} delay={1.5} />
        <div className="container">
          <motion.div
            className="contact-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="page-label">Контакты</span>
            <h1 className="page-title">Свяжитесь с нами</h1>
            <p className="page-description">
              Готовы обсудить ваш проект? Мы всегда рады новым идеям и вызовам
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-content">
        <Floating3D type="pyramid" position={{ top: '20%', left: '3%' }} delay={2} />
        <Floating3D type="cube" position={{ bottom: '35%', right: '6%' }} delay={1} />
        <div className="container">
          <div className="contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h2>Давайте начнем разговор</h2>
              <p>
                Заполните форму, и мы свяжемся с вами в ближайшее время для обсуждения
                деталей вашего проекта.
              </p>

              <div className="contact-info-items">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    className="contact-info-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="contact-info-icon">
                      <info.icon size={24} />
                    </div>
                    <div>
                      <div className="contact-info-title">{info.title}</div>
                      <div className="contact-info-value">{info.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="form-group">
                <label htmlFor="name">Имя *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Сообщение *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  'Отправка...'
                ) : submitted ? (
                  'Отправлено! ✓'
                ) : (
                  <>
                    <span>Отправить сообщение</span>
                    <Send size={20} />
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>
      </div>
    </PageTransition>
  )
}

export default Contact

