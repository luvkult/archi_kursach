import { motion } from 'framer-motion'
import './FloatingParticles.css'

function FloatingParticles({ count = 30 }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 15 + Math.random() * 10,
    size: 2 + Math.random() * 3,
  }))

  return (
    <div className="floating-particles">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="particle"
          initial={{
            x: `${particle.x}vw`,
            y: `${particle.y}vh`,
            opacity: 0.1 + Math.random() * 0.2,
          }}
          animate={{
            x: [
              `${particle.x}vw`,
              `${particle.x + (Math.random() - 0.5) * 20}vw`,
              `${particle.x}vw`,
            ],
            y: [
              `${particle.y}vh`,
              `${particle.y + (Math.random() - 0.5) * 30}vh`,
              `${particle.y}vh`,
            ],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
        />
      ))}
    </div>
  )
}

export default FloatingParticles

