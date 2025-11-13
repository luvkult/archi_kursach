import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import './InteractiveStats.css'

function InteractiveStats({ stats }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [countedValues, setCountedValues] = useState(stats.map(() => 0))

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const interval = duration / steps

    stats.forEach((stat, index) => {
      // Extract numeric value from strings like "150+", "98%", "24/7"
      const match = stat.value.match(/\d+/)
      if (!match) {
        setCountedValues(prev => {
          const newValues = [...prev]
          newValues[index] = stat.value
          return newValues
        })
        return
      }

      const targetValue = parseInt(match[0])
      let currentStep = 0

      const counter = setInterval(() => {
        currentStep++
        const progress = currentStep / steps
        const easeProgress = 1 - Math.pow(1 - progress, 3) // ease-out cubic
        const currentValue = Math.floor(targetValue * easeProgress)
        
        setCountedValues(prev => {
          const newValues = [...prev]
          newValues[index] = currentValue
          return newValues
        })

        if (currentStep >= steps) {
          clearInterval(counter)
        }
      }, interval)
    })
  }, [isInView, stats])

  return (
    <div ref={ref} className="interactive-stats">
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          className="stat-item"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.05, y: -5 }}
        >
          <div className="stat-icon-wrapper">
            <stat.icon size={32} />
          </div>
          <div className="stat-value">
            {typeof countedValues[index] === 'number'
              ? (stat.value.includes('+') 
                  ? `${countedValues[index]}+`
                  : stat.value.includes('%')
                  ? `${countedValues[index]}%`
                  : stat.value.includes('/')
                  ? stat.value // Keep "24/7" as is
                  : countedValues[index])
              : countedValues[index] || stat.value
            }
          </div>
          <div className="stat-label">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  )
}

export default InteractiveStats

