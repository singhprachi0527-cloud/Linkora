import { motion } from "framer-motion";
import { ArrowRight, ChartNoAxesCombined, Link, SlidersHorizontal, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link,
    title: "Paste your URL",
    description: "Start by pasting the long URL you want to shorten into Linkora.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Customise your link",
    description: "Create a clean, memorable short link that fits your brand or purpose.",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Share & Track",
    description: "Share your link and explore its performance through analytics.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden px-6 py-20 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#C17C79]/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F0A68A]">
            <Sparkles size={14} /> HOW IT WORKS
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#FBE2CB] sm:text-4xl md:text-5xl">
            Short links, <span className="text-[#F0A68A]">made simple.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#B7A9B0]">
            Go from a long URL to a shareable link and useful insights in three easy steps.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="grid gap-5 md:grid-cols-3 md:gap-6"
        >
          {steps.map(({ number, icon: Icon, title, description }, index) => (
            <motion.article
              key={number}
              variants={cardVariants}
              whileHover={{ y: -5, borderColor: "rgba(240,166,138,0.45)" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#342D35] to-[#2D2730] p-6 shadow-xl shadow-black/10 sm:p-8"
            >
              {index < steps.length - 1 && (
                <div aria-hidden="true" className="pointer-events-none absolute left-[calc(100%+1.25rem)] top-[5.1rem] z-20 hidden w-6 -translate-x-1/2 items-center justify-center text-[#C17C79] md:flex">
                  <span className="absolute right-1/2 h-px w-6 translate-x-1/2 bg-gradient-to-r from-[#C17C79]/30 to-[#F0A68A]/70" />
                  <ArrowRight size={16} className="relative rounded-full bg-[#29232B]" />
                </div>
              )}

              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#B7A9B0]">STEP {number}</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C17C79]/20 bg-[#65505A]/30 text-[#F0A68A] transition duration-300 group-hover:border-[#F0A68A]/40 group-hover:bg-[#65505A]/60">
                  <Icon size={21} strokeWidth={1.8} />
                </span>
              </div>

              <h3 className="text-xl font-semibold tracking-tight text-[#FBE2CB]">{title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#B7A9B0]">{description}</p>

              <div className="mt-8 h-px w-full bg-gradient-to-r from-[#C17C79]/35 via-white/[0.07] to-transparent" />
              <div className="mt-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#8E8289]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C17C79]" /> Linkora workflow
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;
