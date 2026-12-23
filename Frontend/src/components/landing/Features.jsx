
import { motion } from "framer-motion";

import {
  Link2,
  BarChart3,
  Layers3,
  Zap,
  ArrowRight,
  TrendingUp,
  MousePointer2,
  LayoutDashboard,
} from "lucide-react";

// Animation settings
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// Reusable feature card
function FeatureCard({ icon: Icon, title, description, visual, delay = 0 }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        borderColor: "rgba(240, 166, 138, 0.55)",
      }}
      transition={{ duration: 0.3 }}
      className="relative z-10 rounded-2xl border border-[#C17C79]/30 bg-[#342D35]/80 p-6 shadow-xl backdrop-blur-md"
    >
      {/* Icon */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C17C79]/20 text-[#F0A68A]">
        <Icon size={25} />
      </div>

      {/* Feature information */}
      <h3 className="text-lg font-semibold text-[#FBE2CB]">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#B7A9B0]">
        {description}
      </p>

      {/* Small visual element */}
      <div className="mt-5">
        {visual}
      </div>

      {/* Arrow */}
      <div className="mt-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#C17C79]/30 text-[#F0A68A] transition-colors group-hover:bg-[#F0A68A] group-hover:text-[#29232B]">
        <ArrowRight size={17} />
      </div>
    </motion.div>
  );
}

function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-6 py-24 lg:px-10 lg:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C17C79]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#F0A68A]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C17C79]/40 px-5 py-2 text-xs font-semibold tracking-[0.18em] text-[#F0A68A]">
            <Zap size={15} fill="currentColor" />
            OUR FEATURES
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-tight text-[#FBE2CB] md:text-5xl">
            Powerful features for
            <br />
            <span className="text-[#F0A68A]">smarter</span> link management.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#B7A9B0] md:text-lg">
            Everything you need to create, manage and track your links,
            all in one beautiful platform.
          </p>
        </motion.div>

        {/* Main visual layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid items-center gap-6 lg:grid-cols-[1fr_1.45fr_1fr]"
        >

          {/* Left feature cards */}
          <div className="flex flex-col gap-6">

            <FeatureCard
              icon={Link2}
              title="Custom Short Links"
              description="Create personalised links that are easy to remember and share."
              visual={
                <div className="inline-flex rounded-lg border border-[#C17C79]/30 bg-[#29232B] px-4 py-2 text-sm text-[#F0A68A]">
                  yourbrand.link
                </div>
              }
            />

            <FeatureCard
              icon={BarChart3}
              title="Link Analytics"
              description="Track clicks and explore link performance through your dashboard."
              visual={
                <div className="flex items-end gap-2">
                  {[35, 55, 42, 75, 58, 90, 68, 100].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-[#C17C79] to-[#F0A68A]"
                        style={{ height: `${height * 0.35}px` }}
                      />
                    )
                  )}
                </div>
              }
            />

          </div>

          {/* Center dashboard preview */}
          <motion.div
            variants={cardVariants}
            whileHover={{ rotate: 0, scale: 1.015 }}
            className="relative z-20 rounded-3xl border border-[#C17C79]/50 bg-[#211C24] p-4 shadow-[0_0_70px_rgba(193,124,121,0.12)] md:p-6 lg:-rotate-2"
          >

            {/* Dashboard top bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-2">
                <Zap size={23} fill="#F0A68A" className="text-[#F0A68A]" />

                <span className="text-lg font-bold text-[#FBE2CB]">
                  Linkora.
                </span>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C17C79]/20 text-[#F0A68A]">
                <LayoutDashboard size={17} />
              </div>
            </div>

            {/* Dashboard content */}
            <div className="py-5">

              <h3 className="mb-5 text-xl font-semibold text-[#FBE2CB]">
                Dashboard
              </h3>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2">

                <div className="rounded-xl border border-white/5 bg-[#342D35] p-3">
                  <Link2 size={20} className="mb-3 text-[#F0A68A]" />
                  <p className="text-xs text-[#B7A9B0]">Total Links</p>
                  <p className="mt-1 text-xl font-bold text-[#FBE2CB]">24</p>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#342D35] p-3">
                  <BarChart3 size={20} className="mb-3 text-[#F0A68A]" />
                  <p className="text-xs text-[#B7A9B0]">Total Clicks</p>
                  <p className="mt-1 text-xl font-bold text-[#FBE2CB]">12.5K</p>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#342D35] p-3">
                  <TrendingUp size={20} className="mb-3 text-emerald-400" />
                  <p className="text-xs text-[#B7A9B0]">Growth</p>
                  <p className="mt-1 text-xl font-bold text-emerald-400">+24%</p>
                </div>

              </div>

              {/* Click overview */}
              <div className="mt-5 rounded-xl border border-white/5 bg-[#342D35] p-4">

                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#FBE2CB]">
                    Clicks Overview
                  </span>

                  <span className="rounded-md bg-[#29232B] px-2 py-1 text-xs text-[#B7A9B0]">
                    Last 30 Days
                  </span>
                </div>

                <div className="flex h-28 items-end gap-2">
                  {[25, 40, 32, 68, 48, 78, 52, 85, 60, 95, 72, 100].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-[#C17C79] to-[#F0A68A]"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="mt-3 flex justify-between text-xs text-[#B7A9B0]">
                  <span>Week 1</span>
                  <span>Week 2</span>
                  <span>Week 3</span>
                  <span>Week 4</span>
                </div>

              </div>

            </div>
          </motion.div>

          {/* Right feature cards */}
          <div className="flex flex-col gap-6">

            <FeatureCard
              icon={Layers3}
              title="Link Management"
              description="Organise, edit and manage all your links from a single dashboard."
              visual={
                <div className="flex items-center gap-2 rounded-lg bg-[#29232B] p-3 text-sm text-[#B7A9B0]">
                  <Link2 size={16} className="text-[#F0A68A]" />
                  <span>yourbrand.link/demo</span>
                </div>
              }
            />

            <FeatureCard
              icon={Zap}
              title="Quick Link Creation"
              description="Turn any long URL into a short, clean link in seconds."
              visual={
                <div className="flex items-center justify-between rounded-lg bg-[#29232B] p-3">
                  <span className="text-sm text-[#B7A9B0]">
                    Long URL
                  </span>
                  <ArrowRight size={18} className="text-[#F0A68A]" />
                  <span className="text-sm font-medium text-[#F0A68A]">
                    Short URL
                  </span>
                </div>
              }
            />

          </div>

        </motion.div>

        {/* Small bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="mt-10 text-center text-xs text-[#B7A9B0]"
        >
          A simpler way to create, organise and understand your links.
        </motion.p>

      </div>
    </section>
  );
}

export default Features;
