import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, FolderOpen, Mail, ChevronDown } from "lucide-react";
import image from "../../public/profileimage.jpg";
const roles = [
  "Frontend Developer",
  "MERN Stack Developer",
  "Exploring AI Technologies",
];

const FloatingParticle = ({ delay, duration, size, left, top }) => (
  <motion.div
    className="absolute rounded-full bg-cyan-400/30"
    style={{
      width: size,
      height: size,
      left: `${left}%`,
      top: `${top}%`,
    }}
    animate={{
      y: [0, -30, 0],
      opacity: [0.2, 0.6, 0.2],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.substring(0, displayText.length - 1)
              : currentRole.substring(0, displayText.length + 1),
          );
        },
        isDeleting ? 40 : 80,
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <FloatingParticle delay={0} duration={4} size={6} left={10} top={20} />
        <FloatingParticle delay={1} duration={5} size={4} left={80} top={30} />
        <FloatingParticle
          delay={2}
          duration={3.5}
          size={8}
          left={25}
          top={70}
        />
        <FloatingParticle
          delay={0.5}
          duration={4.5}
          size={5}
          left={70}
          top={60}
        />
        <FloatingParticle
          delay={1.5}
          duration={3}
          size={3}
          left={50}
          top={15}
        />
        <FloatingParticle
          delay={2.5}
          duration={5.5}
          size={7}
          left={90}
          top={80}
        />

        <motion.div
          className="absolute top-1/4 right-[15%] w-64 h-64 border border-cyan-500/10 rounded-full"
          animate={{ rotate: 360 }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute bottom-1/4 left-[10%] w-40 h-40 border border-violet-500/10 rounded-2xl"
          animate={{ rotate: -360 }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Hero content */}
      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 -translate-y-4 md:-translate-y-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-cyan-400 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Available for new opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-[family-name:var(--font-display)] leading-[1.1] tracking-tight mb-4"
            >
              Hi, I&apos;m <span className="gradient-text">Kishor Kumar</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="min-h-10 sm:min-h-12 mb-6"
            >
              <p className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300">
                <span className="text-cyan-400">{displayText}</span>
                <span className="inline-block w-0.5 h-6 sm:h-7 bg-cyan-400 ml-1 animate-pulse align-middle" />
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              I craft beautiful, performant web experiences with modern
              technologies. Passionate about clean code, thoughtful design, and
              building products that make a difference.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <a
                href="/Kishor_Resume.pdf"
                download="Kishor_Resume.pdf"
                className="btn-primary"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>

              <button
                onClick={() => scrollTo("projects")}
                className="btn-secondary"
              >
                <FolderOpen className="w-4 h-4" />
                View Projects
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className="btn-outline"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </button>
            </motion.div>
          </div>

          {/* Right - Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-400/20 via-violet-500/20 to-pink-500/20 blur-2xl scale-110" />

              {/* Main avatar container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full glass gradient-border overflow-hidden">
                <img
                  src={image}
                  alt="Kishor Kumar"
                  className="w-full h-full object-cover rounded-full object-[center_30%]"
                />
              </div>

              {/* React badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -top-2 -right-2 sm:top-4 sm:-right-4 glass px-3 py-1.5 rounded-xl text-xs font-medium text-cyan-300 shadow-lg"
              >
                React
              </motion.div>

              {/* Node.js badge */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
                className="absolute -bottom-2 -left-2 sm:bottom-6 sm:-left-6 glass px-3 py-1.5 rounded-xl text-xs font-medium text-violet-300 shadow-lg"
              >
                Node.js
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-slate-500 tracking-widest uppercase">
            Scroll
          </span>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          >
            <ChevronDown className="w-5 h-5 text-cyan-400/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
