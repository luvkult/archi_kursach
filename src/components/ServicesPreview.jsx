import { motion } from 'framer-motion'
import { Leaf, Home, TreePine, Droplets } from 'lucide-react'
import './ServicesPreview.css'

const services = [
  {
    icon: Leaf,
    title: 'Ландшафтное проектирование',
    description: 'Создание уникальных концепций и планов',
  },
  {
    icon: Home,
    title: 'Благоустройство территорий',
    description: 'Комплексные работы по улучшению пространства',
  },
  {
    icon: TreePine,
    title: 'Озеленение специальных участков',
    description: 'Подбор и высадка растений, создание садов',
  },
  {
    icon: Droplets,
    title: 'Системы полива растений',
    description: 'Автоматизированные системы орошения',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

function ServicesPreview({ children }) {
  return (
    <section className="services-preview">
      {children}
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Услуги</span>
          <h2 className="section-title">Что мы предлагаем</h2>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="service-icon">
                <service.icon size={32} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesPreview



