import { useScroll, motion } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[9999] h-0.5 origin-left"
      style={{ scaleX: scrollYProgress, background: 'linear-gradient(to right, #1B4332, #0D9488, #D97706)' }}
    />
  )
}
