import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Link2,
  Eye,
  EyeOff,
  Mail,
  Lock,
  MousePointerClick,
  TrendingUp,
} from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(
      "Login UI is ready. Backend authentication will be connected later."
    );
  };

  const handleGoogleLogin = () => {
    setMessage("Google authentication will be connected later.");
  };

  return (
    <div className="min-h-screen bg-[#29232B] text-[#FBE2CB] lg:grid lg:grid-cols-2">

      {/* Left Side */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#342D35] p-12 lg:flex xl:p-16">

        <Link to="/" className="flex w-fit items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0A68A] text-[#29232B]">
            <Zap size={24} fill="currentColor" />
          </div>

          <span className="text-2xl font-bold">
            Linkora<span className="text-[#F0A68A]">.</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-lg">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#65505A] px-4 py-2 text-sm text-[#F0A68A]">
            <Zap size={15} />
            Your links, simplified.
          </span>

          <h1 className="text-5xl font-bold leading-tight xl:text-6xl">
            Shorten.
            <br />
            Share.
            <br />
            <span className="text-[#F0A68A]">Track. Grow.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-[#B7A9B0]">
            Turn long URLs into powerful short links.
            Manage your links and understand your audience
            with Linkora.
          </p>

          {/* Illustration */}
          <div className="mt-12 rounded-2xl border border-[#65505A]/60 bg-[#29232B] p-5 shadow-2xl">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#B7A9B0]">
                  Link performance
                </p>
                <h3 className="mt-1 text-2xl font-bold">
                  24,856
                  <span className="ml-2 text-sm font-medium text-[#F0A68A]">
                    ↗ 18.6%
                  </span>
                </h3>
              </div>

              <div className="rounded-xl bg-[#65505A]/40 p-3 text-[#F0A68A]">
                <TrendingUp size={24} />
              </div>
            </div>

            <div className="mt-7 flex h-24 items-end gap-2">
              {[35, 55, 42, 75, 58, 90, 68, 100, 76, 88, 62, 95].map(
                (height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-[#C17C79]"
                    style={{ height: `${height}%` }}
                  />
                )
              )}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 text-sm text-[#B7A9B0]">
                <Link2 size={16} />
                Total link clicks
              </div>

              <div className="flex items-center gap-2 text-sm text-[#F0A68A]">
                <MousePointerClick size={16} />
                Live preview
              </div>
            </div>
          </div>
        </div>

        <p className="text-sm text-[#B7A9B0]">
          © 2026 Linkora. All rights reserved.
        </p>

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#C17C79]/10 blur-3xl" />
      </section>

      {/* Right Side */}
      <section className="flex min-h-screen flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-24">

        <Link
          to="/"
          className="mb-12 flex w-fit items-center gap-2 text-sm text-[#B7A9B0] transition hover:text-[#F0A68A]"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mx-auto w-full max-w-md">

          <div className="mb-9">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#65505A]/40 text-[#F0A68A] lg:hidden">
              <Zap size={25} fill="currentColor" />
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#F0A68A]">
              Welcome back
            </p>

            <h2 className="text-4xl font-bold tracking-tight">
              Login to Linkora
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#B7A9B0]">
              Enter your details to access your account.
            </p>
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-5 py-3.5 text-sm font-semibold transition hover:border-[#C17C79] hover:bg-[#403640]"
          >
            <svg viewBox="0 0 48 48" className="h-5 w-5">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.38 38.06 46.98 31.94 46.98 24.55Z"/>
              <path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19Z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.88-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.15 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
            </svg>
            Continue with Google
          </button>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#65505A]" />
            <span className="text-xs text-[#B7A9B0]">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-[#65505A]" />
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <Mail size={18} className="text-[#B7A9B0]" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-[#8F808A]"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-medium text-[#F0A68A] transition hover:text-[#FBE2CB]"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <Lock size={18} className="text-[#B7A9B0]" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-[#8F808A]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#B7A9B0] transition hover:text-[#F0A68A]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 text-sm text-[#B7A9B0]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#F0A68A]"
              />
              Remember me
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0A68A] py-3.5 font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]"
            >
              Login to your account
              <ArrowRight size={18} />
            </button>

            {message && (
              <p role="status" className="rounded-lg bg-[#65505A]/40 p-3 text-sm leading-5 text-[#F0A68A]">
                {message}
              </p>
            )}

          </form>

          <p className="mt-8 text-center text-sm text-[#B7A9B0]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#F0A68A] transition hover:text-[#FBE2CB]"
            >
              Register
            </Link>
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;