import { Link } from "react-router-dom";
import { Zap, CodeXml, BriefcaseBusiness } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#29232B]">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">

        {/* Brand */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0A68A] text-[#29232B]">
                <Zap size={20} fill="currentColor" />
              </div>

              <span className="text-xl font-bold tracking-tight text-[#FBE2CB]">
                Linkora<span className="text-[#F0A68A]">.</span>
              </span>
            </Link>

            <p className="mt-2 max-w-sm text-sm text-[#B7A9B0]">
              Shorten smarter. Share better. Understand every click.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#B7A9B0]">
            <a href="/#features" className="transition hover:text-[#F0A68A]">
              Features
            </a>

            <a href="/#analytics" className="transition hover:text-[#F0A68A]">
              Analytics
            </a>

            <a href="/#how-it-works" className="transition hover:text-[#F0A68A]">
              How it works
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[#B7A9B0]">
            © {new Date().getFullYear()} Linkora. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#B7A9B0] transition hover:text-[#F0A68A]"
            >
              <CodeXml size={18} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#B7A9B0] transition hover:text-[#F0A68A]"
            >
              <BriefcaseBusiness size={18} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;