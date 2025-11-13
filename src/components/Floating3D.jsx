import { motion } from 'framer-motion'
import './Floating3D.css'

const shapes = ['cube', 'sphere', 'pyramid']

function Floating3D({ type = 'cube', position = { top: '20%', left: '10%' }, delay = 0 }) {
  const randomShape = shapes[Math.floor(Math.random() * shapes.length)]
  
  return (
    <motion.div
      className={`floating-3d floating-3d-${type || randomShape}`}
      style={position}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0.3, 0.6, 0.3],
        scale: [1, 1.2, 1],
        rotateX: [0, 360],
        rotateY: [0, 360],
        rotateZ: [0, 180, 360],
        y: [0, -30, 0],
      }}
      transition={{
        duration: 15 + Math.random() * 10,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

export default Floating3D






