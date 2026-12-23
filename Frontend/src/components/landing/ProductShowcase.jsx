
import { motion } from "framer-motion";
import {
  Link2,
  ArrowRight,
  Copy,
  Zap,
  Settings2,
  BarChart3,
  MousePointerClick,
  ShieldCheck,
  Globe2,
  Sparkles,
} from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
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

function ProductShowcase() {
  return (
    <section
      id="features"
      className="relative overflow-hidden px-6 py-20 lg:px-10 lg:py-28"
    >

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-[#C17C79]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-[#F0A68A]">
            <Sparkles size={15} />
            The Linkora Experience
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#FBE2CB] sm:text-4xl md:text-5xl">
            Your links,{" "}
            <span className="text-[#F0A68A]">
              simplified.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#B7A9B0]">
            Everything you need to create, customise and
            manage your short links, all in one place.
          </p>
        </motion.div>


        {/* Main Product Visual */}
        <motion.div
          initial={{ opacity: 0, y: 55 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto max-w-4xl"
        >

          <div className="rounded-2xl border border-white/10 bg-[#342D35] p-5 shadow-2xl shadow-black/20 sm:p-8 md:p-10">

            {/* Product Header */}
            <div className="mb-9 flex items-center justify-between border-b border-white/10 pb-6">

              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#F0A68A]" />
                  <span className="text-xs font-medium uppercase tracking-wider text-[#B7A9B0]">
                    LINK WORKSPACE
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-[#FBE2CB] sm:text-2xl">
                  Create your short link
                </h3>

                <p className="mt-2 text-sm text-[#B7A9B0]">
                  Turn long URLs into simple, shareable links.
                </p>
              </div>

              <div className="hidden rounded-xl bg-[#65505A]/40 p-4 text-[#F0A68A] sm:block">
                <Link2 size={27} />
              </div>

            </div>


            {/* URL Input Preview */}
            <div className="grid gap-6 md:grid-cols-[1fr_0.8fr]">

              <div>

                {/* Destination URL */}
                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#B7A9B0]">
                    Destination URL
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#29232B] px-4 py-4">
                    <Globe2 size={18} className="shrink-0 text-[#F0A68A]" />

                    <span className="truncate text-sm text-[#B7A9B0]">
                      https://yourwebsite.com/blog/my-article
                    </span>
                  </div>
                </div>


                {/* Custom Alias */}
                <div className="mb-6">
                  <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-[#B7A9B0]">
                    Custom Alias
                  </label>

                  <div className="flex items-center rounded-xl border border-white/10 bg-[#29232B] px-4 py-4">
                    <span className="text-sm text-[#B7A9B0]">
                      linkora.io/
                    </span>

                    <span className="text-sm font-medium text-[#F0A68A]">
                      my-article
                    </span>
                  </div>
                </div>


                {/* Advanced Options */}
                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#29232B]/60 px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Settings2 size={18} className="text-[#F0A68A]" />

                    <span className="text-sm text-[#FBE2CB]">
                      Advanced options
                    </span>
                  </div>

                  <span className="text-xs text-[#B7A9B0]">
                    Optional
                  </span>
                </div>

              </div>


              {/* Preview Panel */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#29232B] p-5">

                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B7A9B0]">
                      Link Preview
                    </span>

                    <span className="rounded-full bg-[#65505A]/40 px-3 py-1 text-[10px] font-medium text-[#F0A68A]">
                      LIVE PREVIEW
                    </span>
                  </div>

                  <div className="mb-5 rounded-xl bg-[#342D35] p-4">
                    <div className="mb-2 flex items-center gap-2 text-xs text-[#B7A9B0]">
                      <Link2 size={14} />
                      YOUR SHORT LINK
                    </div>

                    <p className="break-all text-lg font-semibold text-[#F0A68A]">
                      linkora.io/my-article
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#B7A9B0]">
                        Link status
                      </span>

                      <span className="flex items-center gap-2 text-[#F0A68A]">
                        <span className="h-2 w-2 rounded-full bg-[#F0A68A]" />
                        Ready to create
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#B7A9B0]">
                        Link type
                      </span>

                      <span className="text-[#FBE2CB]">
                        Custom alias
                      </span>
                    </div>
                  </div>
                </div>

                <button className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0A68A] px-5 py-4 text-sm font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]">
                  Generate short link
                  <ArrowRight size={17} />
                </button>

              </div>

            </div>


            {/* Generated Link Result */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.8 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-8 border-t border-white/10 pt-7"
            >

              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-[#FBE2CB]">
                  Your generated link
                </h4>

                <span className="text-xs text-[#B7A9B0]">
                  Example preview
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#29232B] p-3 sm:p-4">

                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-[#65505A]/40 p-2 text-[#F0A68A]">
                    <Link2 size={18} />
                  </div>

                  <span className="truncate text-sm font-medium text-[#F0A68A]">
                    linkora.io/my-article
                  </span>
                </div>

                <button
                  aria-label="Copy short link"
                  className="shrink-0 rounded-lg bg-[#65505A]/40 p-3 text-[#FBE2CB] transition hover:bg-[#65505A]"
                >
                  <Copy size={17} />
                </button>

              </div>

            </motion.div>

          </div>
        </motion.div>


        {/* Product Benefits */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          className="mt-16 grid gap-5 md:grid-cols-3"
        >

          {/* Benefit 1 */}
          <motion.div
            variants={itemVariants}
            className="group rounded-2xl border border-white/10 bg-[#342D35] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C17C79]/50"
          >
            <div className="mb-6 inline-flex rounded-xl bg-[#65505A]/40 p-3 text-[#F0A68A] transition group-hover:bg-[#65505A]">
              <Zap size={23} />
            </div>

            <h3 className="text-lg font-semibold text-[#FBE2CB]">
              Lightning-fast creation
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#B7A9B0]">
              Create clean, shareable short links without
              dealing with lengthy URLs.
            </p>
          </motion.div>


          {/* Benefit 2 */}
          <motion.div
            variants={itemVariants}
            className="group rounded-2xl border border-white/10 bg-[#342D35] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C17C79]/50"
          >
            <div className="mb-6 inline-flex rounded-xl bg-[#65505A]/40 p-3 text-[#F0A68A] transition group-hover:bg-[#65505A]">
              <Settings2 size={23} />
            </div>

            <h3 className="text-lg font-semibold text-[#FBE2CB]">
              Personalised links
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#B7A9B0]">
              Customise your aliases to make every link
              memorable and recognisable.
            </p>
          </motion.div>


          {/* Benefit 3 */}
          <motion.div
            variants={itemVariants}
            className="group rounded-2xl border border-white/10 bg-[#342D35] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C17C79]/50"
          >
            <div className="mb-6 inline-flex rounded-xl bg-[#65505A]/40 p-3 text-[#F0A68A] transition group-hover:bg-[#65505A]">
              <BarChart3 size={23} />
            </div>

            <h3 className="text-lg font-semibold text-[#FBE2CB]">
              Meaningful insights
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#B7A9B0]">
              Get a clearer picture of your link performance
              through click analytics.
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default ProductShowcase;
