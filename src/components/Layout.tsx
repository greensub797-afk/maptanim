import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Trees, Map, LogOut, BookOpen, MessageSquare, Calendar as CalendarIcon, Activity } from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';
import { useEffect } from 'react';

export default function Layout() {
  const user = useStore(state => state.user);
  const logout = useStore(state => state.logout);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate('/');
    }
  }, [user, navigate]);

  if (!user) return null;

  const isMonitoringHubActive = location.pathname.startsWith('/plot/') || location.pathname === '/monitoring-hub';

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative">
      {/* Sidebar */}
      <aside className="w-64 bg-[#115E34] text-white flex flex-col justify-between z-10 w-64 shadow-xl">
        <div className="overflow-y-auto">
          <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0 sticky top-0 bg-[#115E34] z-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3">
              <Trees className="w-6 h-6 text-emerald-400" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white drop-shadow-sm">MapTanim</span>
          </div>
          
          <nav className="p-4 space-y-6 mt-2">
            <div>
              <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-emerald-200/50 mb-2">Farm Management</h3>
              <div className="space-y-1">
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) => cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <LayoutDashboard className="w-5 h-5 mr-3" />
                  My Farms Dashboard
                </NavLink>
                <NavLink
                  to="/create-plot"
                  className={({ isActive }) => cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <Map className="w-5 h-5 mr-3" />
                  Farm Maps & Zones
                </NavLink>
              </div>
            </div>

            <div>
              <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-emerald-200/50 mb-2">Operations</h3>
              <div className="space-y-1">
                <NavLink
                  to="/calendar"
                  className={({ isActive }) => cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <CalendarIcon className="w-5 h-5 mr-3" />
                  Calendar
                </NavLink>
                <NavLink
                  to="/monitoring-hub"
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isMonitoringHubActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <Activity className="w-5 h-5 mr-3" />
                  Monitoring Hub
                </NavLink>
              </div>
            </div>

            <div>
              <h3 className="px-4 text-[10px] font-bold uppercase tracking-widest text-emerald-200/50 mb-2">Knowledge & Support</h3>
              <div className="space-y-1">
                <NavLink
                  to="/album"
                  className={({ isActive }) => cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <BookOpen className="w-5 h-5 mr-3" />
                  Agri-Library
                </NavLink>
                <NavLink
                  to="/community"
                  className={({ isActive }) => cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors w-full border border-transparent",
                    isActive ? "bg-emerald-600/50 text-white shadow-inner font-bold border-emerald-500" : "text-emerald-100/70 hover:bg-emerald-800 hover:text-white"
                  )}
                >
                  <MessageSquare className="w-5 h-5 mr-3" />
                  Community Hub
                </NavLink>
              </div>
            </div>
          </nav>
        </div>
        <div className="p-4 border-t border-emerald-800 shrink-0">
          <div className="mb-4 px-2">
            <p className="text-sm font-medium text-white">{user.firstName} {user.lastName}</p>
            <p className="text-xs text-emerald-200/60 truncate">{user.email}</p>
          </div>
          <button
            onClick={() => {
              logout();
            }}
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-emerald-200/60 rounded-xl hover:bg-emerald-800 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50 z-10 flex flex-col relative w-full">
        <Outlet />
      </main>
    </div>
  );
}
