import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard'
import './FeaturedProjects.css'

const projects = [
  {
    id: 1,
    title: 'Современный сад в центре Москвы',
    category: 'Частный ландшафт',
    image: '/images/projects/project-1.jpg',
    video: '/videos/project-1.MP4',
    description: 'Преобразование городского пространства в зеленый оазис',
    fullDescription: 'Полная реконструкция небольшого участка в центре Москвы с созданием современного сада, включающего зоны отдыха, декоративные элементы и систему автоматического полива.',
    year: '2023',
    area: '450 м²',
    features: [
      'Система автоматического полива',
      'Зоны отдыха с мебелью',
      'Декоративное освещение',
      'Малые архитектурные формы',
    ],
  },
  {
    id: 2,
    title: 'Парк отдыха на берегу озера',
    category: 'Общественное пространство',
    image: '/images/projects/project-2.jpg',
    video: '/videos/project-2.MP4',
    description: 'Создание зоны релаксации с уникальной экосистемой',
    fullDescription: 'Разработка концепции и реализация общественного парка с пешеходными дорожками, зонами для пикников, детской площадкой и сохранением естественной экосистемы.',
    year: '2023',
    area: '12,000 м²',
    features: [
      'Пешеходные дорожки',
      'Детская площадка',
      'Зоны для пикников',
      'Сохранение экосистемы',
    ],
  },
  {
    id: 3,
    title: 'Ландшафт загородного дома',
    category: 'Частный ландшафт',
    image: '/images/projects/project-3.jpg',
    video: '/videos/project-3.MP4',
    description: 'Гармоничное сочетание природы и архитектуры',
    fullDescription: 'Комплексное благоустройство территории загородного дома с созданием ландшафта, который подчеркивает архитектуру здания и создает уютное пространство для жизни.',
    year: '2022',
    area: '2,500 м²',
    features: [
      'Благоустроенная территория',
      'Декоративные насаждения',
      'Зона барбекю',
      'Игровая площадка для детей',
    ],
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

function FeaturedProjects({ children }) {
  return (
    <section className="featured-projects">
      {children}
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Портфолио</span>
          <h2 className="section-title">Избранные проекты</h2>
          <p className="section-description">
            Каждый проект — это уникальная история преобразования пространства
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>

        <motion.div
          className="section-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to="/projects" className="view-all-link">
            <span>Посмотреть все проекты</span>
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProjects



