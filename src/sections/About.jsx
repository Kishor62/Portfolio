import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { Code2, Lightbulb, Rocket, Heart } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable, and well-documented code is at the core of everything I build.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description:
      "I love turning complex challenges into elegant solutions through thoughtful architecture.",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    description:
      "Constantly exploring new technologies and best practices to stay ahead in the industry.",
  },
  {
    icon: Heart,
    title: "User Focused",
    description:
      "Every decision is driven by creating meaningful experiences for the end user.",
  },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading title="About Me" subtitle="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-slate-300 leading-relaxed text-base md:text-lg">
              I&apos;m a passionate{" "}
              <span className="text-cyan-400 font-medium">
                Frontend Developer
              </span>{" "}
              with a strong interest in building modern, responsive, and
              visually engaging web applications. My journey into web
              development started with curiosity and has grown into a passion
              for creating meaningful digital experiences.
            </p>

            <p className="text-slate-400 leading-relaxed">
              I work with HTML, CSS, JavaScript, React, and Tailwind CSS to
              create clean, interactive, and user-friendly interfaces. I enjoy
              turning creative ideas into functional websites while focusing on
              performance, accessibility, and responsive design.
            </p>

            <p className="text-slate-400 leading-relaxed">
              I&apos;m continuously exploring new technologies, improving my
              development skills, and building projects that help me grow as a
              developer. I&apos;m always excited to collaborate on interesting
              projects, learn from others, and transform ideas into real-world
              web experiences.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4">
                <p className="text-2xl font-bold gradient-text">fresher</p>
                <p className="text-xs text-slate-500 mt-1">Years Experience</p>
              </div>
              <div className="glass rounded-xl p-4">
                <p className="text-2xl font-bold gradient-text">3</p>
                <p className="text-xs text-slate-500 mt-1">
                  Projects Completed
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass gradient-border rounded-2xl p-5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 flex items-center justify-center mb-4 group-hover:from-cyan-500/25 group-hover:to-violet-500/25 transition-colors">
                  <item.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
