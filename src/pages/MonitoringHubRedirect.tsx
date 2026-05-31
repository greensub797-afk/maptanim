import { Navigate, Link } from 'react-router-dom';
import { useStore } from '../store';
import { Activity } from 'lucide-react';

export default function MonitoringHubRedirect() {
  const plots = useStore(state => state.plots);
  if (plots.length > 0) {
    return <Navigate to={`/plot/${plots[0].id}`} replace />;
  }
  return (
    <div className="p-8 max-w-5xl mx-auto flex flex-col items-center justify-center h-full text-center">
      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 flex items-center justify-center rounded-3xl mb-4">
        <Activity className="w-8 h-8" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mb-2">Monitoring Hub</h2>
      <p className="text-slate-500 mb-6">No active plots found to monitor. Please create a farm plot first.</p>
      <Link to="/create-plot" className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition shadow-sm">
        Create Plot
      </Link>
    </div>
  )
}
