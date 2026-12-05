import { motion } from "framer-motion";

const SkillCard = ({ name, icon: Icon, category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative"
    >
      <div className="glass gradient-border rounded-2xl p-5 md:p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:bg-white/[0.04]">
        <div className="relative">
          <div className="absolute inset-0 bg-cyan-400/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="relative w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 border border-white/5 group-hover:border-cyan-400/30 transition-colors duration-300">
            {Icon && (
              <Icon className="w-6 h-6 md:w-7 md:h-7 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
            )}
          </div>
        </div>
        <h3 className="text-sm md:text-base font-semibold text-slate-200 group-hover:text-white transition-colors">
          {name}
        </h3>
        <span className="text-[10px] uppercase tracking-wider text-slate-500 group-hover:text-cyan-400/70 transition-colors">
          {category}
        </span>
      </div>
    </motion.div>
  );
};

export default SkillCard;
