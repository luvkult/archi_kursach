import { motion } from 'framer-motion'
import { Award, Users, Calendar, Target } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import InteractiveStats from '../components/InteractiveStats'
import Floating3D from '../components/Floating3D'
import './About.css'

const stats = [
  { icon: Award, value: '150+', label: 'Завершенных проектов' },
  { icon: Users, value: '10+', label: 'Лет опыта' },
  { icon: Calendar, value: '24/7', label: 'Поддержка клиентов' },
  { icon: Target, value: '98%', label: 'Довольных клиентов' },
]

const values = [
  {
    title: 'Индивидуальный подход',
    description: 'Каждый проект уникален и разрабатывается с учетом всех особенностей и пожеланий клиента.',
  },
  {
    title: 'Экологичность',
    description: 'Мы используем только экологичные материалы и методы, заботясь об окружающей среде.',
  },
  {
    title: 'Инновации',
    description: 'Постоянно изучаем новые технологии и тренды в ландшафтном дизайне.',
  },
  {
    title: 'Качество',
    description: 'Гарантируем высокое качество работы на всех этапах реализации проекта.',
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

function About() {
  return (
    <PageTransition>
      <div className="about-page">
      <section className="about-hero">
        <Floating3D type="sphere" position={{ top: '25%', left: '8%' }} delay={0} />
        <Floating3D type="cube" position={{ bottom: '20%', right: '5%' }} delay={1.5} />
        <div className="container">
          <motion.div
            className="about-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="page-label">О нас</span>
            <h1 className="page-title">Создаем пространства, которые вдохновляют</h1>
            <p className="page-description">
              Команда профессиональных ландшафтных архитекторов с многолетним опытом
              создания уникальных пространств, сочетающих функциональность и эстетику.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="about-stats">
        <Floating3D type="pyramid" position={{ top: '30%', right: '10%' }} delay={2} />
        <div className="container">
          <InteractiveStats stats={stats} />
        </div>
      </section>

      <section className="about-story">
        <Floating3D type="cube" position={{ top: '40%', left: '3%' }} delay={1} />
        <Floating3D type="sphere" position={{ bottom: '25%', right: '8%' }} delay={2.5} />
        <div className="container">
          <div className="story-content">
            <motion.div
              className="story-text"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <h2>Наша история</h2>
              <p>
                Наша компания была основана с целью создания ландшафтных решений,
                которые не просто красивы, но и функциональны, экологичны и
                долговечны. Мы верим, что правильно спроектированное пространство
                может изменить качество жизни.
              </p>
              <p>
                За годы работы мы реализовали более 150 проектов различной сложности
                — от небольших частных садов до крупных общественных пространств.
                Каждый проект для нас — это возможность создать что-то уникальное.
              </p>
            </motion.div>
            <motion.div
              className="story-image"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="story-img-placeholder"
                style={{
                  backgroundImage: 'url(/images/about/about-story.jpg)',
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <Floating3D type="cube" position={{ top: '20%', left: '6%' }} delay={0.5} />
        <Floating3D type="pyramid" position={{ bottom: '30%', right: '5%' }} delay={1.8} />
        <div className="container">
          <motion.div
            className="values-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2>Наши ценности</h2>
            <p>Принципы, которыми мы руководствуемся в работе</p>
          </motion.div>

          <motion.div
            className="values-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5 },
                  },
                }}
                whileHover={{ y: -5 }}
              >
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      </div>
    </PageTransition>
  )
}

export default About

