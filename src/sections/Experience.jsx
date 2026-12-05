import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { Briefcase, GraduationCap, Calendar, Code2 } from "lucide-react";

const timeline = [
  {
    type: "work",
    title: "Frontend Developer",
    organization: "Personal Projects",
    period: "Present",
    description:
      "Skilled in building responsive and interactive web applications using HTML, CSS, JavaScript, React, and Tailwind CSS. Currently expanding my knowledge of backend development and AI technologies to build more powerful and intelligent applications.",
    icon: Briefcase,
  },
  {
    type: "education",
    title: "Bachelor of Computer Applications (BCA)",
    organization: "Maulana Mazharul Haque Arabic and Persian University",
    period: "2023 – 2026",
    description:
      "Pursuing a Bachelor of Computer Applications with a focus on programming, computer science fundamentals, database management, and web development.",
    icon: GraduationCap,
  },
  {
    type: "education",
    title: "Intermediate (12th)",
    organization: "BSEB, Patna",
    period: "2023",
    description:
      "Completed intermediate education with 75% marks, building a foundation for further studies in computer applications and technology.",
    icon: GraduationCap,
  },
  {
    type: "education",
    title: "Secondary Education (10th)",
    organization: "BSEB, Patna",
    period: "2021",
    description:
      "Completed secondary education with 63% marks and developed an interest in learning and technology.",
    icon: GraduationCap,
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-violet-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <SectionHeading title="Experience & Education" subtitle="My Journey" />

        <div className="relative max-w-4xl mx-auto mt-12 md:mt-16">
          {/* Timeline vertical line */}
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0
            w-px bg-gradient-to-b from-cyan-400/50
            via-violet-500/40 to-transparent
            md:-translate-x-px"
          />

          <div className="space-y-10 md:space-y-14">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{
                    once: true,
                    margin: "-50px",
                  }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className={`relative flex items-start
                    gap-5 md:gap-0
                    ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Timeline card */}
                  <div
                    className={`flex-1 ml-14 md:ml-0
                      ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}
                  >
                    <div
                      className="glass gradient-border rounded-2xl
                      p-5 sm:p-6 w-full
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:shadow-[0_10px_40px_rgba(34,211,238,0.08)]
                      hover:border-cyan-400/30"
                    >
                      {/* Date */}
                      <div
                        className={`flex items-center gap-2 mb-3
                          ${isLeft ? "md:justify-end" : "md:justify-start"}`}
                      >
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />

                        <span className="text-xs sm:text-sm text-cyan-400 font-medium">
                          {item.period}
                        </span>
                      </div>

                      {/* Category */}
                      <span
                        className="inline-block text-[10px] sm:text-xs
                        uppercase tracking-wider
                        text-violet-300 bg-violet-500/10
                        border border-violet-500/20
                        rounded-full px-3 py-1 mb-3"
                      >
                        {item.type === "work"
                          ? "Project Experience"
                          : "Education"}
                      </span>

                      {/* Title */}
                      <h3
                        className="text-base sm:text-lg md:text-xl
                        font-bold text-white mb-2
                        leading-snug"
                      >
                        {item.title}
                      </h3>

                      {/* Organization */}
                      <p className="text-sm text-violet-300/80 mb-3">
                        {item.organization}
                      </p>

                      {/* Description */}
                      <p
                        className="text-sm text-slate-400
                        leading-relaxed"
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center timeline icon */}
                  <div
                    className="absolute left-6 md:left-1/2
                    -translate-x-1/2 z-10"
                  >
                    <div
                      className="w-12 h-12 rounded-full glass
                      flex items-center justify-center
                      border border-cyan-500/30
                      shadow-[0_0_20px_rgba(34,211,238,0.15)]
                      bg-slate-950/80"
                    >
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                  </div>

                  {/* Opposite side spacer */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-16"
        >
          <div
            className="inline-flex items-center gap-3
            glass rounded-full px-5 py-3
            border border-cyan-500/20"
          >
            <Code2 className="w-5 h-5 text-cyan-400" />

            <p className="text-sm text-slate-400">
              Always learning, always building.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
