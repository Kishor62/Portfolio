import { motion } from 'framer-motion'

const SectionHeading = ({ title, subtitle, align = 'center' }) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 mb-4"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400" />
        <span className="text-cyan-400 text-sm font-medium tracking-widest uppercase">
          {subtitle}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-display)] tracking-tight"
      >
        <span className="gradient-text">{title}</span>
      </motion.h2>
    </div>
  )
}

export default SectionHeading
