
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Zap } from "lucide-react";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "If an account exists with this email, you will receive a password reset link."
    );
  };

  return (
    <div className="min-h-screen bg-[#29232B] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#342D35] p-8 sm:p-10">

        <Link to="/" className="mb-10 inline-flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0A68A] text-[#29232B]">
            <Zap size={21} fill="currentColor" />
          </div>
          <span className="text-xl font-bold text-[#FBE2CB]">
            Linkora<span className="text-[#F0A68A]">.</span>
          </span>
        </Link>

        <div className="mb-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0A68A]/10 text-[#F0A68A]">
            <Mail size={24} />
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[#FBE2CB]">
            Forgot password?
          </h1>

          <p className="text-sm leading-6 text-[#B7A9B0]">
            No worries! Enter your registered email address and
            we'll help you reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#FBE2CB]">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#29232B] px-4 py-3 text-sm text-[#FBE2CB] outline-none transition placeholder:text-[#8E8089] focus:border-[#F0A68A]"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-xl bg-[#F0A68A] px-5 py-3.5 font-semibold text-[#29232B] transition hover:bg-[#FBE2CB]"
          >
            Send reset link
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-xl border border-[#F0A68A]/20 bg-[#F0A68A]/10 p-3 text-sm leading-6 text-[#FBE2CB]">
            {message}
          </p>
        )}

        <Link
          to="/login"
          className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-[#B7A9B0] transition hover:text-[#F0A68A]"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
