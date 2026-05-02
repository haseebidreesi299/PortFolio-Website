import React from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
    navigate("/");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center
      bg-linear-to-br from-zinc-900 via-emerald-900 to-teal-900 px-4"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 rounded-2xl
          bg-zinc-900/80 backdrop-blur-xl
          border border-zinc-700 shadow-2xl
          flex flex-col gap-5"
      >
        <h2
          className="text-3xl font-extrabold text-center mb-2
          bg-linear-to-r from-emerald-400 to-teal-400
          bg-clip-text text-transparent"
        >
          Welcome Back
        </h2>

        <p className="text-center text-zinc-400 text-sm mb-4">
          Login to continue shopping
        </p>

        <input
          type="email"
          placeholder="Email address"
          required
          className="w-full px-4 py-3 rounded-lg
            bg-zinc-800 text-white placeholder-zinc-400
            border border-zinc-700
            focus:outline-none focus:ring-2 focus:ring-emerald-500
            transition"
        />

        <input
          type="password"
          placeholder="Password"
          required
          className="w-full px-4 py-3 rounded-lg
            bg-zinc-800 text-white placeholder-zinc-400
            border border-zinc-700
            focus:outline-none focus:ring-2 focus:ring-emerald-500
            transition"
        />

        <button
          type="submit"
          className="mt-2 py-3 rounded-lg font-semibold text-white
           bg-linear-to-r from-zinc-900 via-emerald-900 to-teal-900
            hover:from-emerald-600 hover:to-teal-600
            active:scale-95 transition-all shadow-lg cursor-pointer"
        >
          Login
        </button>

        <p className="text-xs text-center text-zinc-500 mt-3">
          Secure login · No data shared
        </p>
      </form>
    </div>
  );
};

export default Login;
