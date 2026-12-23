

import { Link } from "react-router-dom";
import { ArrowUpRight, Zap } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#29232B]/90 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0A68A] text-[#29232B]">
            <Zap size={21} fill="currentColor" />
          </div>

          <span className="text-xl font-bold tracking-tight text-[#FBE2CB]">
            Linkora<span className="text-[#F0A68A]">.</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-9 text-sm text-[#B7A9B0] md:flex">

          <a
            href="/#features"
            className="transition hover:text-[#FBE2CB]"
          >
            Features
          </a>

          <a
            href="/#analytics"
            className="transition hover:text-[#FBE2CB]"
          >
            Analytics
          </a>

          <a
            href="/#how-it-works"
            className="transition hover:text-[#FBE2CB]"
          >
            How it works
          </a>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">

          <Link
            to="/login"
            className="hidden text-sm font-medium text-[#FBE2CB] transition hover:text-[#F0A68A] sm:block"
          >
            Log in
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-full bg-[#F0A68A] px-5 py-3 text-sm font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]"
          >
            Get Started
            <ArrowUpRight size={16} />
          </Link>

        </div>

      </nav>
    </header>
  );
}

export default Navbar;
