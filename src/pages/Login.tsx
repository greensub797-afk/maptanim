import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sprout, Mail, Lock, Eye } from "lucide-react";
import { useStore } from "../store";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const login = useStore((state) => state.login);
  const navigate = useNavigate();

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    login({
      firstName: "Jane",
      lastName: "Doe",
      email: formData.email || "user@example.com",
      number: "1234567890",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#1b5e3a] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-emerald-500/30">
      <div className="sm:mx-auto sm:w-full sm:max-w-[480px]">
        <div className="bg-[#246e46] py-10 px-6 shadow-2xl sm:rounded-[2rem] sm:px-12 border border-white/10">
          <div className="flex flex-col items-center mb-8">
            <Sprout
              className="w-8 h-8 text-emerald-400 mb-2"
              strokeWidth={2.5}
            />
            <h2 className="text-xl font-bold text-white tracking-tight">
              MapTanim
            </h2>
            <p className="text-[10px] text-emerald-200/80 mb-6 font-medium">
              West Negros University
            </p>

            <h3 className="text-xl font-bold text-white mb-1">
              Log in to your account
            </h3>
            <p className="text-sm text-emerald-100/70">
              Enter your credentials to continue
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSimulatedSubmit}>
            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-emerald-200/50" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="magsasaka@example.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="password"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-emerald-200/50" />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 pr-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-emerald-200/50 hover:text-emerald-200 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex w-full justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Log In
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-emerald-100/70">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-white hover:text-emerald-300 underline underline-offset-2 decoration-emerald-500/50"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
