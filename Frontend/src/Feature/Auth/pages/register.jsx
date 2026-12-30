import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../Hook/useAuth";

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  async function formSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const success = await handleRegister({
      username,
      email,
      password,
    });

    if (success) {
      navigate("/");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-10">
      <div className="w-full max-w-md bg-[#18181b] border border-zinc-800 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Create Account
        </h2>

        <p className="text-zinc-400 text-center mb-8">
          Register to get started
        </p>

        <form className="space-y-5" onSubmit={formSubmit}>
          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Full Name
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your full name"
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create password"
              minLength={8}
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
              minLength={8}
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div className="flex items-start gap-2 text-sm text-zinc-400">
            <input type="checkbox" required className="mt-1 accent-white" />
            <p>I agree to the Terms & Conditions and Privacy Policy.</p>
          </div>

          <button
            type="submit"
            className="w-full bg-white hover:bg-zinc-300 text-black font-semibold py-3 rounded-lg transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-zinc-400 mt-6">
          Already have an account?
          <Link
            to="/"
            className="text-white font-semibold ml-1 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
