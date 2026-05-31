import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../store';
import { CROP_DATA } from '../data';
import { Droplets, ThermometerSun, AlertTriangle, ArrowLeft, CheckCircle2, CloudRain, ChevronUp, ChevronDown, X, Sprout } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatDistanceToNow, differenceInCalendarDays, differenceInDays, addDays } from 'date-fns';

export default function PlotMonitor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const plot = useStore(state => state.plots.find(p => p.id === id));
  const harvestPlot = useStore(state => state.harvestPlot);
  const updatePlotSimulatedData = useStore(state => state.updatePlotSimulatedData);
  const waterPlot = useStore(state => state.waterPlot);
  const fertilizePlot = useStore(state => state.fertilizePlot);
  const undoWaterPlot = useStore(state => state.undoWaterPlot);
  const undoFertilizePlot = useStore(state => state.undoFertilizePlot);
  
  const [weatherAlert, setWeatherAlert] = useState<'none' | 'heat' | 'rain'>('none');
  const [showFertilizerRecs, setShowFertilizerRecs] = useState(false);

  useEffect(() => {
    if (!plot) return;

    // Simulate real-time monitoring updates
    const interval = setInterval(() => {
      const tempDiff = Math.floor(Math.random() * 3) - 1; // -1 to 1
      const waterDiff = Math.floor(Math.random() * 5) - 2; // -2 to 2

      let newTemp = plot.temperature + tempDiff;
      let newWater = Math.max(0, Math.min(100, plot.waterNeeds - waterDiff)); // clamped

      if (newTemp > 35) setWeatherAlert('heat');
      else if (newWater > 80) setWeatherAlert('rain');
      else setWeatherAlert('none');

      updatePlotSimulatedData(plot.id, newTemp, newWater);
    }, 5000); // update every 5 seconds for visual effect

    return () => clearInterval(interval);
  }, [plot, updatePlotSimulatedData]);

  if (!plot) {
    return (
      <div className="p-8">
        <p>Plot not found.</p>
        <button onClick={() => navigate('/dashboard')} className="text-emerald-600 underline">Return to Dashboard</button>
      </div>
    );
  }

  const crops = plot.cropIds.map(id => CROP_DATA.find(c => c.id === id)).filter(Boolean) as typeof CROP_DATA;
  const primaryCrop = crops[0];
  const isGrowing = plot.status === 'Growing';

  const FERTILIZER_OPTIONS = [
    {
      category: 'Organic Fertilizers',
      items: [
        'Compost (decomposed organic waste)',
        'Animal manure (chicken, cow, goat)',
        'Vermicompost (from worms)',
        'Green manure (plants turned into soil)'
      ]
    },
    {
      category: 'Inorganic / Chemical Fertilizers',
      items: [
        'Urea (Nitrogen)',
        'Ammonium sulfate',
        'NPK (complete fertilizer like 14-14-14)'
      ]
    },
    {
      category: 'Liquid Fertilizers',
      items: [
        'Foliar fertilizer (sprayed on leaves)',
        'Fertigation (mixed with irrigation)'
      ]
    }
  ];

  const today = new Date();
  const lastWateredDate = plot.lastWatered ? new Date(plot.lastWatered) : null;
  const isWateredToday = lastWateredDate ? differenceInCalendarDays(today, lastWateredDate) === 0 : false;
  
  const lastFertilizedDate = plot.lastFertilized ? new Date(plot.lastFertilized) : null;
  const fertilizerFreq = primaryCrop?.fertilizerFrequencyDays || 14;
  const daysSinceFertilized = lastFertilizedDate ? differenceInDays(today, lastFertilizedDate) : null;
  const isFertilizedRecently = daysSinceFertilized !== null ? daysSinceFertilized < fertilizerFreq : false;

  const plantedDate = new Date(plot.plantedAt);
  const maxDaysToHarvest = crops.reduce((max, crop) => Math.max(max, crop.daysToHarvest), 0);
  const daysSincePlanted = differenceInCalendarDays(today, plantedDate);
  const daysToHarvestLeft = Math.max(0, maxDaysToHarvest - daysSincePlanted);

  return (
    <div className="p-8 max-w-5xl mx-auto font-sans h-full overflow-auto relative z-10 w-full">
      <button 
        onClick={() => navigate('/dashboard')} 
        className="flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
      </button>

      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{plot.name}</h1>
          <p className="text-slate-500 mt-1">Planted {formatDistanceToNow(new Date(plot.plantedAt))} ago • Soil: {plot.soilType}</p>
        </div>
        <div className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest border ${
          isGrowing ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'
        }`}>
          Status: {plot.status}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Monitoring Widgets */}
        <Link 
          to="/calendar" 
          state={{ date: addDays(plantedDate, maxDaysToHarvest).toISOString() }}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hidden-mobile hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-emerald-600 mb-4">
            <div className="flex items-center">
              <Sprout className="w-4 h-4 mr-2" /> Days to Harvest
            </div>
            <span className="opacity-0 group-hover:opacity-100 transition-opacity text-emerald-500">View Calendar</span>
          </div>
          <div className="flex items-end">
            <span className="text-5xl font-mono tracking-tighter text-slate-900">{daysToHarvestLeft}</span>
            <span className="text-xl font-medium text-slate-500 mb-1 ml-2">days</span>
          </div>
          {daysToHarvestLeft <= 0 ? (
            <p className="text-xs text-amber-600 font-bold mt-2">Ready for harvest</p>
          ) : (
            <p className="text-xs text-emerald-600 font-bold mt-2">Growing phase</p>
          )}
        </Link>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center text-[10px] uppercase font-bold tracking-widest text-amber-600 mb-4">
            <ThermometerSun className="w-4 h-4 mr-2" /> Temperature
          </div>
          <div className="flex items-end">
            <span className="text-5xl font-mono tracking-tighter text-slate-900">{plot.temperature}</span>
            <span className="text-xl font-medium text-slate-500 mb-1 ml-1">°C</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-4">
            <CloudRain className="w-4 h-4 mr-2 text-indigo-500" /> Weather Alert
          </div>
          <div className="flex-1 flex items-center justify-center">
            {weatherAlert === 'none' && (
              <div className="text-emerald-600 flex flex-col items-center mt-2">
                <CheckCircle2 className="w-8 h-8 mb-2 opacity-80" />
                <span className="font-bold text-xs">Clear skies</span>
              </div>
            )}
            {weatherAlert === 'heat' && (
              <div className="text-rose-600 flex flex-col items-center mt-2">
                <AlertTriangle className="w-8 h-8 mb-2 opacity-80" />
                <span className="font-bold text-xs text-center">Extreme Heat Warning.<br/>Increase irrigation.</span>
              </div>
            )}
            {weatherAlert === 'rain' && (
              <div className="text-blue-600 flex flex-col items-center mt-2">
                <CloudRain className="w-8 h-8 mb-2 opacity-80" />
                <span className="font-bold text-xs text-center">Heavy Rain Alert.<br/>Ensure drainage is clear.</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm text-slate-800">
            <h3 className="font-bold text-[1.1rem] mb-2 text-slate-900">5-Day Forecast</h3>
            <div className="space-y-0">
              <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div className="font-bold w-16 text-slate-900">Today</div>
                <div className="flex items-center gap-2 w-32 justify-center">
                  <CloudRain className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-slate-500">29° / 25°</span>
                </div>
                <div className="w-16 flex justify-end">
                  <div className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-bold w-full text-center">100%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div className="font-medium text-slate-600 w-16">Mon</div>
                <div className="flex items-center gap-2 w-32 justify-center">
                  <CloudRain className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-slate-500">31° / 25°</span>
                </div>
                <div className="w-16 flex justify-end">
                  <div className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-bold w-full text-center">99%</div>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div className="font-medium text-slate-600 w-16">Tue</div>
                <div className="flex items-center gap-2 w-32 justify-center">
                  <CloudRain className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-slate-500">30° / 25°</span>
                </div>
                <div className="w-16 flex justify-end">
                  <div className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-bold w-full text-center">96%</div>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div className="font-medium text-slate-600 w-16">Wed</div>
                <div className="flex items-center gap-2 w-32 justify-center">
                  <CloudRain className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-slate-500">32° / 25°</span>
                </div>
                <div className="w-16 flex justify-end">
                  <div className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-bold w-full text-center">94%</div>
                </div>
              </div>

              <div className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div className="font-medium text-slate-600 w-16">Thu</div>
                <div className="flex items-center gap-2 w-32 justify-center">
                  <CloudRain className="w-5 h-5 text-blue-500" />
                  <span className="font-medium text-slate-500">31° / 25°</span>
                </div>
                <div className="w-16 flex justify-end">
                  <div className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs font-bold w-full text-center">73%</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-bold tracking-widest uppercase text-slate-500">Management Actions</h2>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex gap-2">
              <button 
                onClick={() => { if (!isWateredToday) waterPlot(plot.id); }}
                disabled={isWateredToday}
                className={`flex-1 text-left p-4 border rounded-2xl transition font-bold flex justify-between items-center text-sm ${
                  isWateredToday 
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 cursor-not-allowed shadow-none'
                    : 'border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 shadow-sm hover:shadow'
                }`}>
                {isWateredToday ? 'Watered Today' : 'Trigger Manual Irrigation'}
                {isWateredToday ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <Droplets className="w-5 h-5 text-blue-600" />}
              </button>
              {isWateredToday && (
                <button
                  onClick={() => undoWaterPlot(plot.id)}
                  className="w-14 flex items-center justify-center border border-rose-200 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-100/80 transition shadow-sm hover:shadow"
                  title="Undo Watering"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <button 
                  onClick={() => { if (!isFertilizedRecently) setShowFertilizerRecs(!showFertilizerRecs); }}
                  disabled={isFertilizedRecently}
                  className={`flex-1 text-left p-4 border rounded-2xl transition font-bold flex justify-between items-center text-sm ${
                    isFertilizedRecently
                     ? 'border-emerald-200 bg-emerald-50 text-emerald-700 cursor-not-allowed shadow-none'
                     : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow shadow-sm text-slate-800'
                  }`}>
                  {isFertilizedRecently ? 'Fertilized Recently' : 'Record Fertilizer Application'}
                  <div className="flex items-center">
                    {!isFertilizedRecently && (showFertilizerRecs ? <ChevronDown className="w-5 h-5 mr-2 text-slate-400"/> : <ChevronUp className="w-5 h-5 mr-2 text-slate-400"/>)}
                    <CheckCircle2 className={`w-5 h-5 ${isFertilizedRecently ? 'text-emerald-600' : 'text-slate-300'}`} />
                  </div>
                </button>
                {isFertilizedRecently && (
                  <button
                    onClick={() => undoFertilizePlot(plot.id)}
                    className="w-14 flex items-center justify-center border border-rose-200 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-100/80 transition shadow-sm hover:shadow"
                    title="Undo Fertilizing"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              
              {showFertilizerRecs && !isFertilizedRecently && (
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl overflow-hidden animate-in slide-in-from-top-2 fade-in">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-emerald-700 mb-4">Select Fertilizer Used</h4>
                  <div className="space-y-4">
                    {FERTILIZER_OPTIONS.map((group, idx) => (
                      <div key={idx}>
                        <h5 className="text-xs font-bold text-slate-500 mb-2">{group.category}</h5>
                        <div className="space-y-2">
                          {group.items.map((item, i) => (
                            <button
                              key={i}
                              onClick={() => { fertilizePlot(plot.id); setShowFertilizerRecs(false); }}
                              className="w-full text-left bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-slate-700 hover:text-emerald-800 transition shadow-sm text-xs p-3 rounded-xl flex items-center justify-between group"
                            >
                              <span className="font-medium">{item}</span>
                              <CheckCircle2 className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-600" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {isGrowing && (
              <button 
                onClick={() => harvestPlot(plot.id)}
                disabled={daysToHarvestLeft > 0}
                className={`mt-6 w-full py-3 rounded-xl font-bold shadow transition-all ${
                  daysToHarvestLeft > 0
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none'
                    : 'bg-amber-400 hover:bg-amber-500 text-amber-950 hover:shadow-md'
                }`}
              >
                Mark as Ready to Harvest
              </button>
            )}
            
            {!isGrowing && (
              <div className="mt-6 w-full p-4 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl font-bold text-center text-sm shadow-sm">
                This crop is Ready to Harvest!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
