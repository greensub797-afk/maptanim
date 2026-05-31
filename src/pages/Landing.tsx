import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Trees, MapPin, FlaskConical, CalendarDays, Sprout } from "lucide-react";
import heroBg from "../assets/images/farm_background_1780223655790.png";
import mapBg from "../assets/images/farm_polygon_mapping_1780224034676.png";
import rulesBg from "../assets/images/agroecological_rule_engine_1780224052806.png";
import { useStore } from "../store";

export default function Landing() {
  const navigate = useNavigate();
  const user = useStore(state => state.user);

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex flex-col">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBg}
            alt="Farmer analyzing plants"
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient Overlay similar to screenshot */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/60 to-emerald-950/20 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-emerald-900/20"></div>
        </div>

        {/* Header */}
        <header className="relative z-10 py-6 px-6 sm:px-12 w-full max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white shadow-md rounded-xl flex items-center justify-center">
              <Trees className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              MapTanim
            </span>
          </div>
          <div className="flex items-center gap-6">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="text-sm font-bold text-white hover:text-emerald-200 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
                >
                  Register
                </Link>
              </>
            ) : (
              <Link
                to="/dashboard"
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-12 w-full max-w-7xl mx-auto py-20 pb-32">
          <div className="max-w-2xl">
            {/* Pill */}
            <div className="inline-flex items-center px-3 py-1.5 rounded-full border border-white/20 bg-black/20 backdrop-blur-md mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
              <span className="text-[10px] font-bold text-white tracking-widest uppercase">
                Designed for Negros Occidental
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Smart mapping for <br />
              <span className="text-emerald-400">modern farmers.</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-emerald-50 max-w-xl mb-10 leading-relaxed font-medium">
              Transform your farm with precision mapping, agroecological
              intercropping analysis, and extension officer verification—all
              from your browser.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate(user ? "/create-plot" : "/login")}
                className="bg-emerald-500 hover:bg-emerald-400 text-white px-8 py-3.5 rounded-full font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center text-sm"
              >
                Draw Your Farm <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <button className="border border-white/20 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-3.5 rounded-full font-bold transition-all hover:scale-105 active:scale-95 text-sm">
                View Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <main className="flex-1 bg-white rounded-t-[3rem] -mt-16 relative z-20 pt-20 pb-32 px-6 sm:px-12 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Everything a Farmer Needs
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              Integrated tools that turn your field knowledge into a verified scientific farming plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Farm Polygon Mapping */}
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden min-h-[300px] shadow-sm group">
              <img src={mapBg} alt="Farm Mapping" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Farm Polygon Mapping</h3>
                <p className="text-slate-200">
                  Draw your exact farm boundary on a satellite map. Hectarage is calculated automatically using geodesic math.
                </p>
              </div>
            </div>

            {/* Zone Profiling */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-center">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100/50">
                <FlaskConical className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Zone Profiling</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Automatic classification of biophysical profiles using real soil and weather APIs.
              </p>
            </div>

            {/* Planting Calendar */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-center">
              <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mb-6 border border-amber-100/50">
                <CalendarDays className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Planting Calendar</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Auto-generated sow, transplant, and harvest schedules based on published crop data.
              </p>
            </div>

            {/* Agroecological Rule Engine */}
            <div className="md:col-span-2 relative rounded-3xl overflow-hidden min-h-[300px] shadow-sm group">
              <img src={rulesBg} alt="Agroecological Rule Engine" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-900/60 to-transparent mix-blend-multiply"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-12 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 rounded-2xl flex items-center justify-center mb-4">
                  <Sprout className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Agroecological Rule Engine</h3>
                <p className="text-slate-200">
                  Our core engine scores 60+ scientifically validated crop pairs from 0 to 100 based on your zone's exact pH, temperature, water, and sunlight conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0b1120] text-slate-400 py-12 px-6 sm:px-12 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center gap-3 mb-4 md:mb-0">
            <div className="w-10 h-10 bg-emerald-950/50 border border-emerald-900/50 rounded-xl flex items-center justify-center">
              <Trees className="w-6 h-6 text-emerald-500" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              MapTanim
            </span>
          </div>
          <div className="text-sm font-medium text-slate-500">
            © 2026 MapTanim. Designed for Negros Occidental.
          </div>
        </div>
      </footer>
    </div>
  );
}
