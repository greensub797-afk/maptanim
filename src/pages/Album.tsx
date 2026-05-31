import { BookOpen, AlertCircle, Info, Stethoscope, Droplet, CheckCircle2 } from 'lucide-react';
import { ALBUM_DATA, CROP_DATA } from '../data';
import { useState } from 'react';
import { cn } from '../lib/utils';

export default function Album() {
  const [activeTab, setActiveTab] = useState<'plants' | 'diseases'>('plants');

  return (
    <div className="p-8 max-w-7xl mx-auto font-sans h-full flex flex-col relative z-10 w-full overflow-hidden">
      <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Crop Library</h1>
          <p className="text-slate-500 mt-1">Reference guide for your plants, standard procedures, and disease prevention.</p>
        </div>
      </div>

      <div className="flex space-x-2 mb-8 bg-white p-1 rounded-2xl w-fit border border-slate-200 shadow-sm shrink-0">
        <button
          onClick={() => setActiveTab('plants')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
            activeTab === 'plants' ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          )}
        >
          Plant Guide
        </button>
        <button
          onClick={() => setActiveTab('diseases')}
          className={cn(
            "px-6 py-2.5 rounded-xl font-bold text-sm transition-all",
            activeTab === 'diseases' ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-100" : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
          )}
        >
          Diseases & Solutions
        </button>
      </div>

      <div className="flex-1 overflow-auto pr-2 pb-8">
        {activeTab === 'plants' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {CROP_DATA.map(crop => (
              <div key={crop.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
                {(crop as any).imageUrl && (
                  <img src={(crop as any).imageUrl} alt={crop.name} className="w-full h-48 object-cover border-b border-slate-100" />
                )}
                <div className="p-6 border-b border-slate-100 bg-slate-50">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900">{crop.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-2 text-[10px] uppercase font-bold tracking-widest">
                    <span className="inline-flex items-center rounded-lg bg-white px-2 py-1 text-slate-600 border border-slate-200 shadow-sm">
                      Ideal Soil: {crop.idealSoil.join(', ')}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-5">
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center mb-1">
                      <BookOpen className="w-3 h-3 mr-1 text-emerald-600"/> Planting instructions
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{crop.instructions.planting}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center mb-1">
                      <Info className="w-3 h-3 mr-1 text-blue-500"/> Spacing & Layout
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{crop.instructions.spacing}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Best Position</h4>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{crop.instructions.position}</p>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mt-6">
                    <h4 className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-1">Why Recommended</h4>
                    <p className="text-sm text-emerald-900 italic leading-relaxed">{crop.instructions.reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'diseases' && (
          <div className="space-y-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-6 shadow-sm">
              <h3 className="text-xl font-bold tracking-tight text-emerald-800 mb-2">SIMPLE FARM RULE (VERY IMPORTANT)</h3>
              <p className="text-sm text-emerald-700 mb-4">Follow this to reduce 80% of diseases.</p>
              <ul className="text-sm text-emerald-900 space-y-2 font-medium">
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" /> Rotate crops every season</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" /> Avoid overwatering</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" /> Give proper spacing</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" /> Use balanced fertilizer</li>
                <li className="flex items-center"><CheckCircle2 className="w-5 h-5 mr-3 text-emerald-600" /> Check plants weekly</li>
              </ul>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {ALBUM_DATA.map(item => (
                <div key={item.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
                  {(item as any).imageUrl && (
                    <img src={(item as any).imageUrl} alt={item.name} className="w-full h-40 object-cover border-b border-slate-100" />
                  )}
                  <div className="p-6 border-b border-slate-100 bg-slate-50">
                    <div className="flex items-center text-rose-600 text-[10px] uppercase font-bold tracking-widest mb-2">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {item.type.toUpperCase()}
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2">{item.name}</h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest bg-white px-2 py-1 rounded border border-slate-200 inline-block text-slate-600 shadow-sm">Affects: <span className="text-emerald-600">{item.target}</span></span>
                  </div>
                  <div className="p-6 space-y-5">
                    {item.symptoms !== 'N/A' && (
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 flex items-center">
                          <Stethoscope className="w-3 h-3 mr-1 text-rose-500" /> Symptoms
                        </h4>
                        <p className="text-sm text-slate-700 leading-relaxed font-medium">{item.symptoms}</p>
                      </div>
                    )}
                    <div>
                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center mb-1">
                        <Info className="w-3 h-3 mr-1 text-blue-500" /> Prevention
                      </h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">{item.prevention}</p>
                    </div>
                    <div className="bg-slate-50 rounded-2xl p-4 mt-6 border border-slate-100">
                      <h4 className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest mb-2">Solutions</h4>
                      <p className="text-sm text-slate-700 leading-relaxed font-medium">{(item as any).solutions}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
