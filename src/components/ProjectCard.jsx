import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import ProjectModal from './ProjectModal'
import './ProjectCard.css'

function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVideoReady, setIsVideoReady] = useState(false)
  const videoRef = useRef(null)
  const hasVideo = project.video

  // Предзагрузка видео при монтировании компонента
  useEffect(() => {
    if (hasVideo && videoRef.current) {
      const video = videoRef.current
      video.load()
      video.addEventListener('loadeddata', () => {
        setIsVideoReady(true)
      }, { once: true })
    }
  }, [hasVideo])

  // Автоматическое воспроизведение при наведении
  useEffect(() => {
    if (videoRef.current && isHovered && isVideoReady) {
      videoRef.current.play().catch(() => {
        // Игнорируем ошибки автовоспроизведения
      })
    } else if (videoRef.current && !isHovered) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }, [isHovered, isVideoReady])

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        delay: index * 0.1,
      },
    },
  }

  return (
    <>
      <motion.div
        className="project-card"
        variants={cardVariants}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setIsModalOpen(true)}
      >
        <div className="project-card-link">
        <div className={`project-image-wrapper ${hasVideo ? 'has-video' : ''}`}>
          <div
            className="project-image"
            style={{
              backgroundImage: `url(${project.image})`,
              opacity: hasVideo && isHovered && isVideoReady ? 0 : 1,
            }}
          />
          {hasVideo && (
            <video
              ref={videoRef}
              className="project-video"
              src={project.video}
              loop
              muted
              playsInline
              preload="auto"
              style={{
                opacity: isHovered && isVideoReady ? 1 : 0,
              }}
            />
          )}
          <div className="project-overlay" />
          <div className="project-category">{project.category}</div>
          {hasVideo && (
            <motion.div
              className="project-video-badge"
              initial={{ scale: 0 }}
              animate={{ scale: isHovered ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <Play size={16} />
              <span>Видео</span>
            </motion.div>
          )}
        </div>

        <div className="project-content">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <motion.div
            className="project-link"
            whileHover={{ x: 5 }}
          >
            <span>Подробнее</span>
            <ArrowRight size={18} />
          </motion.div>
        </div>
        </div>
      </motion.div>

      <ProjectModal
        project={project}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default ProjectCard



