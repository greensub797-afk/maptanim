import { Link } from 'react-router-dom';
import { Sprout, Wheat, Map as MapIcon, Plus, ChevronRight, Droplets, ThermometerSun, Calendar as CalendarIcon } from 'lucide-react';
import { useStore } from '../store';
import { CROP_DATA } from '../data';
import { formatDistanceToNow, differenceInCalendarDays } from 'date-fns';

export default function Dashboard() {
  const plots = useStore(state => state.plots);
  const growing = plots.filter(p => p.status === 'Growing').length;
  const ready = plots.filter(p => p.status === 'Ready to Harvest').length;
  
  return (
    <div className="p-8 max-w-7xl mx-auto font-sans">
      <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Welcome back, {useStore(state => state.user?.firstName || 'User')}</h1>
          <p className="text-slate-500 mt-1">Manage all your planted plots and current growing stages.</p>
        </div>
        <Link 
          to="/create-plot" 
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-emerald-700 transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Zone
        </Link>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Plots</h3>
            <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100">
              <MapIcon className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-4xl font-mono tracking-tighter text-slate-900 mt-4">{plots.length}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Currently Growing</h3>
            <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100">
              <Sprout className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-4xl font-mono tracking-tighter text-slate-900 mt-4">{growing}</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex justify-between items-start">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Ready to Harvest</h3>
            <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100">
              <Wheat className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <p className="text-4xl font-mono tracking-tighter text-slate-900 mt-4">{ready}</p>
        </div>
      </div>

      <div className="flex items-center mb-6 mt-8">
        <div className="w-1.5 h-6 bg-emerald-500 rounded-full mr-3"></div>
        <h2 className="text-xl font-bold text-slate-900">Recent Activities / Plots</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plots.map(plot => {
          const cropNames = plot.cropIds.map(id => CROP_DATA.find(c => c.id === id)?.name).filter(Boolean).join(', ');
          
          const today = new Date();
          const lastWateredDate = plot.lastWatered ? new Date(plot.lastWatered) : null;
          const isWateredToday = lastWateredDate ? differenceInCalendarDays(today, lastWateredDate) === 0 : false;
          
          return (
            <Link 
              key={plot.id} 
              to={`/plot/${plot.id}`}
              className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all flex flex-col relative"
            >
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{plot.name}</h3>
                    <p className="text-sm text-slate-500">{cropNames || 'Unknown Crop'}</p>
                  </div>
                  <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[10px] uppercase font-bold ${
                    plot.status === 'Growing' ? 'bg-blue-50 text-blue-600 border border-blue-100' : 
                    plot.status === 'Ready to Harvest' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 
                    'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {plot.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center text-sm font-medium text-slate-600">
                    <Droplets className="w-4 h-4 text-blue-500 mr-2" />
                    {isWateredToday ? 'Already Water' : `${plot.waterNeeds}%`}
                  </div>
                  <div className="flex items-center text-sm font-medium text-slate-600">
                    <ThermometerSun className="w-4 h-4 text-amber-500 mr-2" />
                    {plot.temperature}°C
                  </div>
                </div>
                
                <p className="text-xs text-slate-400 font-medium mt-4 flex items-center">
                  <CalendarIcon className="w-3 h-3 mr-1" />
                  Planted {formatDistanceToNow(new Date(plot.plantedAt))} ago
                </p>
              </div>
              <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex items-center justify-between group-hover:bg-emerald-50 transition-colors">
                <span className="text-sm font-bold text-emerald-700">Monitor Plot</span>
                <ChevronRight className="w-4 h-4 text-emerald-700" />
              </div>
            </Link>
          );
        })}

        {plots.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-3xl bg-white shadow-sm">
            <div className="bg-emerald-50 p-4 rounded-full mb-4">
              <MapIcon className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No plots created</h3>
            <p className="text-slate-500 mt-2 text-center max-w-sm">Get started by mapping a new farm field and selecting your crops.</p>
            <Link 
              to="/create-plot" 
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow hover:bg-emerald-700 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Zone
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
