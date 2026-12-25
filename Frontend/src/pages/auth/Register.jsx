
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Zap,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Link2,
  TrendingUp,
} from "lucide-react";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      "Registration UI is ready. Backend account creation will be connected later."
    );
  };

  const handleGoogleRegister = () => {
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
            One link.
            <br />
            Endless
            <br />
            <span className="text-[#F0A68A]">possibilities.</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-7 text-[#B7A9B0]">
            Join Linkora and take control of your links.
            Create, manage and understand your link
            performance in one place.
          </p>

          {/* Dashboard Preview */}
          <div className="mt-12 rounded-2xl border border-[#65505A]/60 bg-[#29232B] p-5 shadow-2xl">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#B7A9B0]">
                  Your link workspace
                </p>
                <h3 className="mt-1 text-xl font-bold">
                  Everything in one place
                </h3>
              </div>

              <div className="rounded-xl bg-[#65505A]/40 p-3 text-[#F0A68A]">
                <Link2 size={23} />
              </div>
            </div>

            <div className="mt-6 space-y-3">

              <div className="flex items-center justify-between rounded-xl bg-[#342D35] p-4">
                <div>
                  <p className="text-sm font-medium">linkora.in/product</p>
                  <p className="mt-1 text-xs text-[#B7A9B0]">
                    Your shortened link
                  </p>
                </div>
                <TrendingUp size={20} className="text-[#F0A68A]" />
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#342D35] p-4">
                <div>
                  <p className="text-sm font-medium">Link analytics</p>
                  <p className="mt-1 text-xs text-[#B7A9B0]">
                    Understand your audience
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#F0A68A]">
                  Explore →
                </span>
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
          className="mb-10 flex w-fit items-center gap-2 text-sm text-[#B7A9B0] transition hover:text-[#F0A68A]"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="mx-auto w-full max-w-md">

          <div className="mb-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#65505A]/40 text-[#F0A68A] lg:hidden">
              <Zap size={25} fill="currentColor" />
            </div>

            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-[#F0A68A]">
              Get started
            </p>

            <h2 className="text-4xl font-bold tracking-tight">
              Create an account
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#B7A9B0]">
              Join Linkora and start managing your links.
            </p>
          </div>

          {/* Google Register */}
          <button
            type="button"
            onClick={handleGoogleRegister}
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

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#65505A]" />
            <span className="text-xs text-[#B7A9B0]">
              OR REGISTER WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-[#65505A]" />
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Full name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <User size={18} className="text-[#B7A9B0]" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#8F808A]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <Mail size={18} className="text-[#B7A9B0]" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#8F808A]"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <Lock size={18} className="text-[#B7A9B0]" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#8F808A]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-[#B7A9B0] hover:text-[#F0A68A]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Confirm password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#65505A] bg-[#342D35] px-4 transition focus-within:border-[#F0A68A]">
                <Lock size={18} className="text-[#B7A9B0]" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[#8F808A]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="text-[#B7A9B0] hover:text-[#F0A68A]"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F0A68A] py-3.5 font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]"
            >
              Create account
              <ArrowRight size={18} />
            </button>

            {message && (
              <p
                role="status"
                className="rounded-lg bg-[#65505A]/40 p-3 text-sm leading-5 text-[#F0A68A]"
              >
                {message}
              </p>
            )}

          </form>

          <p className="mt-7 text-center text-sm text-[#B7A9B0]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#F0A68A] transition hover:text-[#FBE2CB]"
            >
              Login
            </Link>
          </p>

        </div>
      </section>
    </div>
  );
}

export default Register;
