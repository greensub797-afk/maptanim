import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Sprout, Mail, Lock, User, MapPin } from "lucide-react";

const NEGROS_MUNICIPALITIES = [
  "Bacolod City",
  "Bago City",
  "Binalbagan",
  "Cadiz City",
  "Calatrava",
  "Candoni",
  "Cauayan",
  "Enrique B. Magalona",
  "Escalante City",
  "Himamaylan City",
  "Hinigaran",
  "Hinoba-an",
  "Ilog",
  "Isabela",
  "Kabankalan City",
  "La Carlota City",
  "La Castellana",
  "Manapla",
  "Moises Padilla",
  "Murcia",
  "Pontevedra",
  "Pulupandan",
  "Sagay City",
  "Salvador Benedicto",
  "San Carlos City",
  "San Enrique",
  "Silay City",
  "Sipalay City",
  "Talisay City",
  "Toboso",
  "Valladolid",
  "Victorias City"
];

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    middleInitial: "",
    email: "",
    password: "",
    confirmPassword: "",
    municipality: "",
    barangay: "",
  });

  const navigate = useNavigate();

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    navigate("/login");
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
              Create your account
            </h3>
            <p className="text-sm text-emerald-100/70">
              Join MapTanim and start planning your farm
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSimulatedSubmit}>
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-12 sm:col-span-5">
                <label
                  className="block text-xs font-medium text-emerald-100 mb-1"
                  htmlFor="firstName"
                >
                  First Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-emerald-200/50" />
                  </div>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="Juan"
                    required
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                  />
                </div>
              </div>
              <div className="col-span-9 sm:col-span-5">
                <label
                  className="block text-xs font-medium text-emerald-100 mb-1"
                  htmlFor="lastName"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Dela Cruz"
                  required
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
              <div className="col-span-3 sm:col-span-2">
                <label
                  className="block text-xs font-medium text-emerald-100 mb-1"
                  htmlFor="middleInitial"
                >
                  M.I.
                </label>
                <input
                  id="middleInitial"
                  type="text"
                  placeholder="X"
                  maxLength={1}
                  value={formData.middleInitial}
                  onChange={(e) =>
                    setFormData({ ...formData, middleInitial: e.target.value.toUpperCase() })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] px-0 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors text-center uppercase"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="email"
              >
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-emerald-200/50" />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="juan@example.com"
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
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="confirmPassword"
              >
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-emerald-200/50" />
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="municipality"
              >
                Municipality
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-emerald-200/50" />
                </div>
                <select
                  id="municipality"
                  required
                  value={formData.municipality}
                  onChange={(e) =>
                    setFormData({ ...formData, municipality: e.target.value })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 pr-8 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors appearance-none"
                >
                  <option value="" disabled className="text-gray-500 bg-white">
                    Select your municipality
                  </option>
                  {NEGROS_MUNICIPALITIES.map((mun) => (
                    <option key={mun} value={mun} className="text-slate-900 bg-white">
                      {mun}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-emerald-200/50">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label
                className="block text-xs font-medium text-emerald-100 mb-1"
                htmlFor="barangay"
              >
                Barangay
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MapPin className="h-4 w-4 text-emerald-200/50" />
                </div>
                <input
                  id="barangay"
                  type="text"
                  placeholder="Enter your barangay"
                  required
                  value={formData.barangay}
                  onChange={(e) =>
                    setFormData({ ...formData, barangay: e.target.value })
                  }
                  className="block w-full rounded-xl border border-white/20 bg-[#2d7d54] pl-10 px-3 py-2.5 text-sm text-white placeholder-emerald-200/50 focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex w-full justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Create Account
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-emerald-100/70">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-white hover:text-emerald-300 underline underline-offset-2 decoration-emerald-500/50"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
