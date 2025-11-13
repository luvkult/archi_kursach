import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Hero from '../components/Hero'
import FeaturedProjects from '../components/FeaturedProjects'
import ServicesPreview from '../components/ServicesPreview'
import Floating3D from '../components/Floating3D'
import './Home.css'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

function Home() {
  return (
    <PageTransition>
      <motion.div
        className="home"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
      <Hero />
      
      <section id="intro-section" className="intro-section">
        <Floating3D type="cube" position={{ top: '15%', right: '5%' }} delay={0} />
        <Floating3D type="sphere" position={{ bottom: '20%', left: '8%' }} delay={1} />
        <div className="container">
          <motion.div
            className="intro-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="intro-badge">
              <Sparkles size={18} />
              <span>Опыт работы более 10 лет</span>
            </div>
            <h2 className="intro-title">
              Превращаем пространства в произведения искусства
            </h2>
            <p className="intro-text">
              Мы создаем уникальные ландшафтные решения, которые гармонично сочетают
              природную красоту с функциональностью современного дизайна. Каждый проект
              — это результат внимательного подхода к деталям и глубокого понимания
              архитектуры пространства.
            </p>
            <Link to="/about" className="intro-link">
              <span>Узнать больше</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      <FeaturedProjects>
        <Floating3D type="pyramid" position={{ top: '30%', left: '3%' }} delay={2} />
        <Floating3D type="cube" position={{ bottom: '25%', right: '5%' }} delay={1.5} />
      </FeaturedProjects>

      <ServicesPreview>
        <Floating3D type="sphere" position={{ top: '50%', right: '8%' }} delay={0.5} />
        <Floating3D type="cube" position={{ bottom: '30%', left: '5%' }} delay={2.5} />
      </ServicesPreview>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Готовы начать свой проект?</h2>
            <p>Свяжитесь с нами, и мы обсудим ваши идеи</p>
            <Link to="/contact" className="cta-button">
              <span>Связаться с нами</span>
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
      </motion.div>
    </PageTransition>
  )
}

export default Home

