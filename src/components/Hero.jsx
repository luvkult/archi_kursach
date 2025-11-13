import { useState, useRef, useEffect, Suspense } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { LandscapePark } from './House3D'
import './Hero.css'

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  const videoRef = useRef(null)
  const heroRef = useRef(null)
  const [show3D, setShow3D] = useState(true)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const checkScreenSize = () => {
      setShow3D(window.innerWidth > 968)
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        mouseX.set((x - 0.5) * 20)
        mouseY.set((y - 0.5) * 20)
      }
    }

    const hero = heroRef.current
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove)
      return () => hero.removeEventListener('mousemove', handleMouseMove)
    }
  }, [mouseX, mouseY])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Автовоспроизведение может не работать, но это нормально
      })
    }
  }, [])

  return (
    <section ref={heroRef} className="hero">
      <motion.div
        className="hero-background"
        style={{ 
          y,
          rotateX: springY,
          rotateY: springX,
        }}
      >
        <div className="hero-video-wrapper">
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={() => {
              if (videoRef.current) {
                videoRef.current.play().catch(() => {})
              }
            }}
          >
            <source src="https://videos.pexels.com/video-files/3045163/3045163-hd_1920_1080_30fps.mp4" type="video/mp4" />
            <source src="https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_30fps.mp4" type="video/mp4" />
            <source src="https://videos.pexels.com/video-files/1448735/1448735-uhd_1440_2732_25fps.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-fallback" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: -1,
          }} />
          <div className="hero-video-overlay" />
        </div>
        <div className="hero-gradient" />
      </motion.div>

      {/* 3D Floating Elements */}
      <div className="hero-3d-elements">
        <motion.div
          className="hero-3d-cube hero-3d-cube-1"
          animate={{
            y: [0, -20, 0],
            rotateY: [0, 360],
            rotateX: [0, 15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="hero-3d-cube hero-3d-cube-2"
          animate={{
            y: [0, 30, 0],
            rotateY: [360, 0],
            rotateX: [15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="hero-3d-cube hero-3d-cube-3"
          animate={{
            y: [0, -15, 0],
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="container">
        <div className="hero-layout">
          <motion.div 
            className="hero-content"
            style={{
              rotateX: springY,
              rotateY: springX,
            }}
          >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Ландшафтная архитектура и дизайн
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30, rotateX: -30 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.span
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            >
              Создаем
            </motion.span>
            <br />
            <motion.span 
              className="hero-title-highlight"
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            >
              гармоничные
            </motion.span>
            {' '}
            <motion.span
              style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
            >
              пространства
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Превращаем ваши идеи в живые, дышащие ландшафты,
            которые вдохновляют и радуют долгие годы
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20, rotateX: -20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div 
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 20,
              }} 
              whileTap={{ scale: 0.95 }}
              style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
            >
              <Link to="/contact" className="hero-button primary">
                <span>Обсудить проект</span>
                <motion.span
                  initial={{ x: 0 }}
                  whileHover={{ x: 5, rotateZ: 10 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
          </motion.div>

          {show3D && (
            <motion.div
              className="hero-3d-house"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            >
              <Suspense fallback={<div className="house-loading">Загрузка...</div>}>
                <Canvas
                  camera={{ position: [0, 2.5, 5], fov: 55 }}
                  gl={{ alpha: true, antialias: true, transparent: true }}
                >
                  <ambientLight intensity={0.8} />
                  <directionalLight
                    position={[5, 8, 5]}
                    intensity={1.2}
                  />
                  <pointLight position={[-5, 5, -5]} intensity={0.6} />
                  <pointLight position={[5, 3, 5]} intensity={0.4} color="#90ee90" />
                  <LandscapePark position={[-0.4, 0, 0]} />
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate
                    autoRotateSpeed={0.8}
                    maxPolarAngle={Math.PI / 1.8}
                    minPolarAngle={Math.PI / 3}
                  />
                </Canvas>
              </Suspense>
            </motion.div>
          )}
        </div>
      </div>
      
      <motion.a
        href="#intro-section"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        style={{ opacity }}
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('intro-section')?.scrollIntoView({ behavior: 'smooth' })
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ 
            duration: 2, 
            ease: 'easeInOut', 
            repeat: Infinity,
            repeatDelay: 0.5
          }}
        >
          <ArrowDown size={24} />
        </motion.div>
        <span>Прокрутите вниз</span>
      </motion.a>
    </section>
  )
}

export default Hero



