import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-10">
      <div className="w-full max-w-md bg-[#18181b] border border-zinc-800 rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Welcome Back!
        </h2>

        <p className="text-zinc-400 text-center mb-8">Login to your account</p>

        <form className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white focus:border-white transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-zinc-200 font-medium mb-2">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 bg-[#27272a] text-white placeholder-zinc-500 border border-zinc-700 rounded-lg outline-none focus:ring-2 focus:ring-white focus:border-white transition"
            />
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-zinc-400">
              <input type="checkbox" className="accent-white w-4 h-4" />
              Remember me
            </label>

            <a
              href="#"
              className="text-zinc-300 hover:text-white hover:underline transition"
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-white hover:bg-zinc-300 text-black font-semibold py-3 rounded-lg transition duration-300 shadow-lg"
          >
            Login
          </button>
        </form>

        <p className="text-center text-zinc-400 mt-6">
          Don't have an account?
          <Link
            to="/register"
            className="text-white font-semibold ml-1 hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
