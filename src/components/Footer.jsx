import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} Full Stack Developer. Crafted with care.
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Built with React, Tailwind CSS & Framer Motion
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Kishor62"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/kishor-kumar-6a95792a7"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:kumarsharmakishor948@gmail.com"
              className="p-2.5 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-all"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-xl glass text-slate-400 hover:text-cyan-400 transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
