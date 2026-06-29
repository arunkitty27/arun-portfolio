'use client'

import { motion } from 'framer-motion'
import { AnimatedGradient } from './AnimatedGradient'

interface BentoCardProps {
  title: string
  value: string | number
  subtitle?: string
  colors: string[]
  delay: number
  size?: 'normal' | 'wide' | 'full'
}

const BentoCard: React.FC<BentoCardProps> = ({
  title,
  value,
  subtitle,
  colors,
  delay,
  size = 'normal',
}) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay + 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
  }

  return (
    <motion.div
      className={`bento-card ${size === 'wide' ? 'bento-wide' : size === 'full' ? 'bento-full' : ''}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      <AnimatedGradient colors={colors} speed={0.05} blur="medium" />
      <motion.div
        className="bento-content"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.h3 className="bento-title" variants={item}>
          {title}
        </motion.h3>
        <motion.p className="bento-value" variants={item}>
          {value}
        </motion.p>
        {subtitle && (
          <motion.p className="bento-subtitle" variants={item}>
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </motion.div>
  )
}

export { BentoCard }
