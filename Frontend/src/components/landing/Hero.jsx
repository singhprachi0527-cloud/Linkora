

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Link2,
  MousePointer2,
  Plus,
  TrendingUp,
} from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:px-10 lg:py-28">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C17C79]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#C17C79]/30 bg-[#65505A]/20 px-4 py-2 text-xs font-medium text-[#F0A68A]">
            <span className="h-2 w-2 rounded-full bg-[#F0A68A]" />
            Smart links. Meaningful insights.
          </div>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#FBE2CB]">
            Shorten links.
            <br />
            <span className="text-[#F0A68A]">
              Amplify reach.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#B7A9B0]">
            Transform long URLs into powerful short links.
            Manage, track and understand every click from
            one beautifully simple workspace.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-3 rounded-full bg-[#F0A68A] px-7 py-4 font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]">
              Start shortening
              <ArrowRight size={18} />
            </button>

            <a
              href="#features"
              className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#FBE2CB] transition hover:text-[#F0A68A]"
            >
              Explore features
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-12 flex items-center gap-8 border-t border-white/10 pt-7">
            <div>
              <h3 className="text-2xl font-semibold text-[#FBE2CB]">
                10K+
              </h3>
              <p className="mt-1 text-xs text-[#B7A9B0]">
                Links created
              </p>
            </div>

            <div className="h-10 w-px bg-white/10" />

            <div>
              <h3 className="text-2xl font-semibold text-[#FBE2CB]">
                2.4M+
              </h3>
              <p className="mt-1 text-xs text-[#B7A9B0]">
                Total clicks
              </p>
            </div>

            <div className="h-10 w-px bg-white/10" />

            <div>
              <h3 className="text-2xl font-semibold text-[#FBE2CB]">
                99.9%
              </h3>
              <p className="mt-1 text-xs text-[#B7A9B0]">
                Uptime target
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right product visualisation */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-2xl border border-white/10 bg-[#342D35] p-5 shadow-2xl shadow-black/30 md:p-7">

            {/* Dashboard header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs text-[#B7A9B0]">
                  WORKSPACE OVERVIEW
                </p>
                <h2 className="mt-2 text-xl font-semibold text-[#FBE2CB]">
                  Your links
                </h2>
              </div>

              <div className="rounded-xl bg-[#65505A]/30 p-3 text-[#F0A68A]">
                <BarChart3 size={22} />
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#29232B] p-4">
                <div className="flex items-center justify-between text-[#B7A9B0]">
                  <span className="text-xs">Total clicks</span>
                  <MousePointer2 size={16} />
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-[#FBE2CB]">
                  24,892
                </h3>
                <p className="mt-2 flex items-center gap-1 text-xs text-[#F0A68A]">
                  <TrendingUp size={13} />
                  +18.6% this month
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#29232B] p-4">
                <div className="flex items-center justify-between text-[#B7A9B0]">
                  <span className="text-xs">Active links</span>
                  <Link2 size={16} />
                </div>
                <h3 className="mt-3 text-2xl font-semibold text-[#FBE2CB]">
                  1,284
                </h3>
                <p className="mt-2 text-xs text-[#F0A68A]">
                  Across your workspace
                </p>
              </div>
            </div>

            {/* Create URL preview */}
            <div className="mt-5 rounded-xl border border-white/10 bg-[#29232B] p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#FBE2CB]">
                  Quick shorten
                </p>
                <Plus size={17} className="text-[#F0A68A]" />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#342D35] p-3">
                <span className="truncate text-xs text-[#B7A9B0]">
                  https://example.com/your-long-url...
                </span>
                <ArrowRight size={15} className="shrink-0 text-[#F0A68A]" />
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-[#B7A9B0]">
                  Your short link preview
                </span>
                <span className="text-xs font-medium text-[#F0A68A]">
                  linkora.io/abc123
                </span>
              </div>
            </div>

            {/* Activity preview */}
            <div className="mt-5 rounded-xl border border-white/10 bg-[#29232B] p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#FBE2CB]">
                  Click activity
                </span>
                <span className="text-xs text-[#B7A9B0]">
                  Last 7 days
                </span>
              </div>

              <div className="mt-5 flex h-20 items-end justify-between gap-2">
                {[35, 55, 42, 75, 58, 90, 68, 100, 72, 85, 62, 95].map(
                  (height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-sm bg-gradient-to-t from-[#C17C79] to-[#F0A68A]"
                      style={{ height: `${height}%` }}
                    />
                  )
                )}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
