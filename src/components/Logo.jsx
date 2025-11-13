import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Logo.css'

function Logo({ white = false, asDiv = false }) {
  const logoId = white ? 'logoGradientWhite' : 'logoGradient'
  const Wrapper = asDiv ? 'div' : Link
  const wrapperProps = asDiv ? {} : { to: '/', className: 'logo-link' }

  return (
    <Wrapper {...wrapperProps}>
      <motion.div
        className={`logo-container ${white ? 'logo-white' : ''}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <motion.svg
          className="logo-icon"
          width="70"
          height="70"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          initial={{ rotate: 0 }}
          whileHover={{ rotate: 15 }}
          transition={{ duration: 0.3 }}
        >
          {/* Лист/растение */}
          <motion.path
            d="M20 8C20 8 15 12 15 18C15 20 16 22 18 22C19 22 20 21 20 20C20 21 21 22 22 22C24 22 25 20 25 18C25 12 20 8 20 8Z"
            fill={white ? '#ffffff' : `url(#${logoId})`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          />
          {/* Стебель */}
          <motion.path
            d="M20 22L20 32"
            stroke={white ? '#ffffff' : `url(#${logoId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
          {/* Второй лист */}
          <motion.path
            d="M24 24C24 24 27 20 30 22C31 22.5 31.5 23.5 30.5 24.5C30 25 29 25 28 24.5"
            stroke={white ? '#ffffff' : `url(#${logoId})`}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          />
          <motion.path
            d="M16 24C16 24 13 20 10 22C9 22.5 8.5 23.5 9.5 24.5C10 25 11 25 12 24.5"
            stroke={white ? '#ffffff' : `url(#${logoId})`}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          />
          {!white && (
            <defs>
              <linearGradient id={logoId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2d8659" />
                <stop offset="100%" stopColor="#4db884" />
              </linearGradient>
            </defs>
          )}
        </motion.svg>
        <div className="logo-text">
          <span className={`logo-name ${white ? 'logo-name-white' : ''}`}>VerdeScape</span>
          <span className={`logo-tagline ${white ? 'logo-tagline-white' : ''}`}>Архитектура ландшафта</span>
        </div>
      </motion.div>
    </Wrapper>
  )
}

export default Logo

