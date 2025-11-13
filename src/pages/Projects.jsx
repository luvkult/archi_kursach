import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import ProjectCard from '../components/ProjectCard'
import Floating3D from '../components/Floating3D'
import './Projects.css'

const allProjects = [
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
  {
    id: 4,
    title: 'Роскошный сад при вилле',
    category: 'Премиум ландшафт',
    image: '/images/projects/project-4.jpg',
    video: '/videos/project-4.MP4',
    description: 'Эксклюзивный дизайн с редкими растениями',
    fullDescription: 'Создание эксклюзивного ландшафта с использованием редких декоративных растений, водных элементов и современной системы освещения.',
    year: '2023',
    area: '3,800 м²',
    features: [
      'Редкие декоративные растения',
      'Водные элементы',
      'Система освещения',
      'Эксклюзивный дизайн',
    ],
  },
  {
    id: 5,
    title: 'Городской сквер',
    category: 'Общественное пространство',
    image: '/images/projects/project-5.jpg',
    video: '/videos/project-5.MP4',
    description: 'Модернизация городского пространства',
    fullDescription: 'Реконструкция старого сквера с добавлением современных элементов, новых посадок и зон для отдыха горожан.',
    year: '2022',
    area: '8,500 м²',
    features: [
      'Модернизация существующих зон',
      'Новые посадки деревьев',
      'Современные элементы дизайна',
      'Зоны для отдыха',
    ],
  },
  {
    id: 6,
    title: 'Частный сад с водоемом',
    category: 'Частный ландшафт',
    image: '/images/projects/project-6.jpg',
    video: '/videos/project-6.MP4',
    description: 'Создание умиротворяющего пространства с водой',
    fullDescription: 'Дизайн и реализация частного сада с декоративным прудом, мостиками и зонами для медитации и отдыха.',
    year: '2024',
    area: '1,200 м²',
    features: [
      'Декоративный пруд',
      'Мостики и переходы',
      'Зона для медитации',
      'Умиротворяющая атмосфера',
    ],
  },
  {
    id: 7,
    title: 'Ботанический сад',
    category: 'Общественное пространство',
    image: '/images/projects/project-7.jpg',
    video: '/videos/project-7.MP4',
    description: 'Создание образовательного пространства',
    fullDescription: 'Проектирование ботанического сада с разнообразной коллекцией растений и образовательными зонами.',
    year: '2023',
    area: '15,000 м²',
    features: [
      'Коллекция редких растений',
      'Образовательные зоны',
      'Экскурсионные маршруты',
      'Научно-исследовательская база',
    ],
  },
  {
    id: 8,
    title: 'Эко-резиденция',
    category: 'Премиум ландшафт',
    image: '/images/projects/project-8.jpg',
    video: '/videos/project-8.MP4',
    description: 'Устойчивый дизайн с акцентом на экологию',
    fullDescription: 'Создание экологичного ландшафта с использованием местных растений и систем переработки воды.',
    year: '2024',
    area: '5,200 м²',
    features: [
      'Местные растения',
      'Система переработки воды',
      'Экологичные материалы',
      'Устойчивый дизайн',
    ],
  },
]

const categories = ['Все', 'Частный ландшафт', 'Общественное пространство', 'Премиум ландшафт']

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Все')

  const filteredProjects = selectedCategory === 'Все'
    ? allProjects
    : allProjects.filter(project => project.category === selectedCategory)

  return (
    <PageTransition>
      <div className="projects-page">
      <section className="projects-hero">
        <Floating3D type="cube" position={{ top: '20%', left: '5%' }} delay={0} />
        <Floating3D type="sphere" position={{ bottom: '30%', right: '8%' }} delay={1} />
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">Наши проекты</h1>
            <p className="page-subtitle">
              Изучите наше портфолио и вдохновитесь возможностями ландшафтного дизайна
            </p>
          </motion.div>
        </div>
      </section>

      <section className="projects-content">
        <Floating3D type="pyramid" position={{ top: '25%', right: '3%' }} delay={2} />
        <Floating3D type="cube" position={{ bottom: '40%', left: '10%' }} delay={1.5} />
        <div className="container">
          <motion.div
            className="projects-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              className="projects-grid-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      </div>
    </PageTransition>
  )
}

export default Projects

