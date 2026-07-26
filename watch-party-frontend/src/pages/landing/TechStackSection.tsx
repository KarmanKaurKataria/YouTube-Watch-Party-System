import { motion } from 'framer-motion';
import { TECH_STACK } from '../../constants/techStack';
import { FadeIn } from '../../components/animations/FadeIn';

export function TechStackSection() {
  return (
    <section id="tech-stack" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">Tech Stack</span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Modern tools, deliberately chosen
          </h2>
        </FadeIn>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {TECH_STACK.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -3, borderColor: 'rgba(0,229,255,0.4)' }}
              className="glass rounded-xl p-5 text-center"
            >
              <div className="font-semibold text-white">{tech.name}</div>
              <div className="mt-1 text-xs text-zinc-500">{tech.category}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
