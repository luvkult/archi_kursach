import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Ruler } from 'lucide-react'
import './ProjectModal.css'

function ProjectModal({ project, isOpen, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="modal-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button className="modal-close" onClick={onClose} aria-label="Закрыть">
              <X size={24} />
            </button>

            <div className="modal-content">
              <div className="modal-image-section">
                {project.video ? (
                  <div className="modal-video-wrapper">
                    <video
                      className="modal-video"
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls
                    />
                  </div>
                ) : (
                  <div
                    className="modal-image"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                )}
                <div className="modal-badge">{project.category}</div>
              </div>

              <div className="modal-info-section">
                <motion.h2
                  className="modal-title"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {project.title}
                </motion.h2>

                <motion.p
                  className="modal-description"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  {project.fullDescription || project.description}
                </motion.p>

                <motion.div
                  className="modal-details"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="detail-item">
                    <Calendar size={20} />
                    <div>
                      <span className="detail-label">Год</span>
                      <span className="detail-value">{project.year}</span>
                    </div>
                  </div>
                  {project.area && (
                    <div className="detail-item">
                      <Ruler size={20} />
                      <div>
                        <span className="detail-label">Площадь</span>
                        <span className="detail-value">{project.area}</span>
                      </div>
                    </div>
                  )}
                </motion.div>

                {project.features && (
                  <motion.div
                    className="modal-features"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                  >
                    <h3>Особенности проекта</h3>
                    <ul>
                      {project.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal

