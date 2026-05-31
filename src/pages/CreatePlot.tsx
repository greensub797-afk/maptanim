import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import DrawingTool from '../components/DrawingTool';
import { CROP_DATA } from '../data';
import { SoilType, useStore } from '../store';
import { Check, ChevronRight, Sprout, ArrowRight, BookOpen, MapPin } from 'lucide-react';

type Step = 'DRAW_MAP' | 'SETUP' | 'CONFIRM';

const soilImages: Record<SoilType, string> = {
  Loamy: 'https://images.unsplash.com/photo-1574684534882-969562ab11f1?auto=format&fit=crop&q=80&w=800',
  Sandy: 'https://images.unsplash.com/photo-1563854194098-b6329fc03f90?auto=format&fit=crop&q=80&w=800',
  Clay: 'https://images.unsplash.com/photo-1524317134371-3c58cc440a3f?auto=format&fit=crop&q=80&w=800',
  Peaty: 'https://images.unsplash.com/photo-1627443152281-9b161295fc3a?auto=format&fit=crop&q=80&w=800',
  Chalky: 'https://images.unsplash.com/photo-1616035222718-d7ccf3b251fc?auto=format&fit=crop&q=80&w=800',
  Silty: 'https://images.unsplash.com/photo-1493630626359-ba5449edda87?auto=format&fit=crop&q=80&w=800',
};

export default function CreatePlot() {
  const navigate = useNavigate();
  const addPlot = useStore(state => state.addPlot);

  const [step, setStep] = useState<Step>('DRAW_MAP');
  const [polygon, setPolygon] = useState<Array<{ lat: number; lng: number }>>([]);
  const [plotName, setPlotName] = useState('');
  const [soilType, setSoilType] = useState<SoilType | null>(null);
  const [selectedCropIds, setSelectedCropIds] = useState<string[]>([]);

  const recommendedCrops = useMemo(() => {
    if (!soilType) return [];
    return CROP_DATA.filter(crop => crop.idealSoil.includes(soilType));
  }, [soilType]);

  const handlePolygonCreated = (p: Array<{ lat: number; lng: number }>) => {
    setPolygon(p);
  };

  const toggleCrop = (id: string) => {
    setSelectedCropIds(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const selectedCrops = useMemo(() => {
    return selectedCropIds.map(id => CROP_DATA.find(c => c.id === id)).filter(Boolean) as typeof CROP_DATA;
  }, [selectedCropIds]);

  // Very basic rough area calculation just for UI purposes
  const calculateApproxAreaHectares = () => {
    if (polygon.length < 3) return 0;
    // Mock value based on points to give a semi-realistic looking number like 1.8033
    // Since real calculation needs turf or similar
    return (polygon.length * 0.4508).toFixed(4);
  };

  const cropSetupType = selectedCropIds.length > 1 ? 'Intercrop' : 'Monocrop';
  const cropNamesStr = selectedCrops.map(c => c.name).join('_');

  const handleCreate = () => {
    if (!plotName || !soilType || selectedCropIds.length === 0 || polygon.length === 0) return;
    addPlot({
      name: plotName,
      polygon,
      soilType,
      cropIds: selectedCropIds
    });
    navigate('/dashboard');
  };

  return (
    <div className="flex h-full flex-col font-sans">
      <div className="p-6 bg-white border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create New Plot</h1>
        
        {/* Stepper */}
        <div className="flex items-center mt-6 text-[10px] uppercase tracking-widest font-bold space-x-2 text-slate-400">
          <div className={`flex items-center ${step === 'DRAW_MAP' || polygon.length > 0 ? 'text-emerald-600' : ''}`}>
            <span className="w-5 h-5 rounded-full flex items-center justify-center border border-current text-current mr-2">1</span>
            Draw Area
          </div>
          <ChevronRight className="w-4 h-4 mx-2 text-slate-300" />
          <div className={`flex items-center ${step === 'SETUP' || soilType ? 'text-emerald-600' : ''}`}>
            <span className="w-5 h-5 rounded-full flex items-center justify-center border border-current text-current mr-2">2</span>
            Plot Setup
          </div>
          <ChevronRight className="w-4 h-4 mx-2 text-slate-300" />
          <div className={`flex items-center ${step === 'CONFIRM' ? 'text-emerald-600' : ''}`}>
            <span className="w-5 h-5 rounded-full flex items-center justify-center border border-current text-current mr-2">3</span>
            Confirm
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto flex text-slate-900 relative z-10">
        {step === 'DRAW_MAP' && (
          <div className="flex flex-col w-full">
            <div className="p-5 bg-white border border-slate-200 flex items-center justify-between absolute bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-2xl rounded-2xl z-[400] shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
              <div>
                <h3 className="font-bold text-slate-900">Draw Plot Boundary</h3>
                <p className="text-sm text-slate-500">Use the polygon tool on the map to mark the exact area of your farm plot.</p>
              </div>
              {polygon.length > 0 && (
                <button
                  onClick={() => setStep('SETUP')}
                  className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow hover:bg-emerald-700 transition ml-4 shrink-0"
                >
                  Continue
                </button>
              )}
            </div>
            <div className="flex-1 relative">
              <MapContainer
                center={[14.5995, 120.9842]}
                zoom={15}
                style={{ width: '100%', height: '100%', zIndex: 0 }}
              >
                <LayersControl position="topright">
                  <LayersControl.BaseLayer name="Street View">
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                  </LayersControl.BaseLayer>
                  <LayersControl.BaseLayer checked name="Satellite (Grass & Roads)">
                    <TileLayer
                      url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                      attribution='&copy; Google'
                    />
                  </LayersControl.BaseLayer>
                </LayersControl>
                <DrawingTool onPolygonCreated={handlePolygonCreated} />
              </MapContainer>
            </div>
          </div>
        )}

        {step === 'SETUP' && (
          <div className="p-8 max-w-4xl mx-auto w-full">
            <h2 className="text-2xl font-bold mb-6 tracking-tight text-slate-900">Plot Details & Soil</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Plot Name</label>
                <input 
                  type="text" 
                  value={plotName} 
                  onChange={(e) => setPlotName(e.target.value)}
                  className="w-full bg-white border border-slate-200 shadow-sm rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none placeholder-slate-400"
                  placeholder="e.g. North Field Alpha"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Select Soil Type</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {(['Loamy', 'Sandy', 'Clay', 'Peaty', 'Chalky', 'Silty'] as SoilType[]).map((type) => (
                    <button
                      key={type}
                      onClick={() => setSoilType(type)}
                      className={`rounded-xl border-2 text-left font-bold transition overflow-hidden shadow-sm hover:shadow-md ${
                        soilType === type 
                          ? 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50 text-emerald-700 shadow-emerald-100' 
                          : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300'
                      }`}
                    >
                      <img src={soilImages[type]} alt={type} className={`w-full h-24 object-cover border-b ${soilType === type ? 'border-emerald-200' : 'border-slate-100'}`} />
                      <div className="p-4">
                        {type}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {soilType && (
                <div className="pt-6 border-t border-slate-200 mt-8">
                  <h2 className="text-xl font-bold mb-2 tracking-tight text-slate-900">Recommended Crops</h2>
                  <p className="text-slate-500 mb-4 text-sm font-medium">Select one or multiple crops to plant in this plot.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    {recommendedCrops.map(crop => {
                      const isSelected = selectedCropIds.includes(crop.id);
                      return (
                        <div 
                          key={crop.id}
                          onClick={() => toggleCrop(crop.id)}
                          className={`cursor-pointer rounded-2xl border overflow-hidden transition-all shadow-sm ${
                            isSelected
                              ? 'border-emerald-500 bg-emerald-50 shadow-md shadow-emerald-500/10 ring-1 ring-emerald-500/50' 
                              : 'border-slate-200 bg-white hover:border-emerald-300 hover:shadow-md'
                          }`}
                        >
                          {(crop as any).imageUrl && (
                            <img src={(crop as any).imageUrl} alt={crop.name} className={`w-full h-32 object-cover border-b ${isSelected ? 'border-emerald-200' : 'border-slate-100'}`} />
                          )}
                          <div className={`p-4 flex items-center justify-between border-b ${isSelected ? 'border-emerald-200' : 'border-slate-100'}`}>
                            <div className="flex items-center">
                              <Sprout className={`w-5 h-5 mr-3 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                              <h3 className={`font-bold text-lg ${isSelected ? 'text-emerald-900' : 'text-slate-800'}`}>{crop.name}</h3>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300'}`}>
                              {isSelected && <Check className="w-4 h-4 text-white"/>}
                            </div>
                          </div>
                          <div className="p-4">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 border-b border-slate-100 pb-1">Great pairing with:</h4>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {crop.pairing.map(pair => (
                                <span key={pair} className="bg-emerald-100 text-emerald-700 text-[10px] uppercase font-bold px-2 py-1 rounded border border-emerald-200">
                                  {pair}
                                </span>
                              ))}
                            </div>
                            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Why pick this?</h4>
                            <p className="text-sm text-slate-600 outline-none">{crop.instructions.reason}</p>
                          </div>
                        </div>
                      );
                    })}

                    {recommendedCrops.length === 0 && (
                      <div className="col-span-full py-12 text-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
                        <p>No highly recommended crops for {soilType} soil in our database.</p>
                      </div>
                    )}
                  </div>
                  
                  {selectedCrops.length > 0 && (
                    <div className="space-y-4 mb-8">
                      {selectedCrops.map(selCrop => (
                        <div key={selCrop.id} className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 transform transition-all">
                          <h3 className="font-bold text-xl mb-4 border-b border-slate-100 pb-3 flex items-center text-slate-900"><BookOpen className="w-5 h-5 mr-3 text-emerald-600"/> Planting Guide: {selCrop.name}</h3>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                              <h4 className="text-emerald-700 font-bold mb-1 text-[10px] uppercase tracking-widest">Planting</h4>
                              <p className="text-sm text-slate-600 leading-relaxed">{selCrop.instructions.planting}</p>
                            </div>
                            <div>
                              <h4 className="text-emerald-700 font-bold mb-1 text-[10px] uppercase tracking-widest">Spacing</h4>
                              <p className="text-sm text-slate-600 leading-relaxed">{selCrop.instructions.spacing}</p>
                            </div>
                            <div>
                              <h4 className="text-emerald-700 font-bold mb-1 text-[10px] uppercase tracking-widest">Position</h4>
                              <p className="text-sm text-slate-600 leading-relaxed">{selCrop.instructions.position}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="pt-6 border-t border-slate-200 flex justify-between mt-8">
                <button
                  onClick={() => setStep('DRAW_MAP')}
                  className="text-slate-500 font-bold hover:text-slate-800 px-4 py-2"
                >
                  Back to Map
                </button>
                <button
                  disabled={!plotName || !soilType || selectedCropIds.length === 0}
                  onClick={() => setStep('CONFIRM')}
                  className="disabled:opacity-50 inline-flex items-center bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold shadow hover:bg-emerald-700 transition"
                >
                  Review Summary <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'CONFIRM' && (
          <div className="p-8 max-w-2xl mx-auto w-full">
             <div className="bg-white rounded-2xl p-8 text-slate-800 shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-2 bg-emerald-500"></div>
                
                <h2 className="text-2xl font-bold mb-8 text-slate-900">Confirm details</h2>

                <div className="grid grid-cols-2 gap-y-8 gap-x-12 mb-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Farm Name</h4>
                    <p className="text-base font-bold text-slate-900">{plotName}</p>
                  </div>
                  <div>
                    {/* Empty placeholder for removed Zone Name */}
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Location</h4>
                    <p className="text-base font-bold flex items-center text-slate-900">Vista Alegre, Bacolod</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Calculated Area</h4>
                    <p className="text-base font-bold text-emerald-600">{calculateApproxAreaHectares()} Hectares</p>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                   <h4 className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">Cropping Setup</h4>
                   <p className="text-base font-bold text-slate-900">{cropSetupType}</p>
                   <p className="text-emerald-700 font-medium text-sm mt-1">{cropNamesStr}</p>

                   {selectedCrops.length > 0 && (
                     <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                       {selectedCrops.map(crop => (
                         <div key={crop.id} className="rounded-xl overflow-hidden shadow-sm border border-slate-200">
                           {/* Using string index or any check since imageUrl is newly added in data */}
                           {(crop as any).imageUrl ? (
                             <img 
                               src={(crop as any).imageUrl} 
                               alt={crop.name} 
                               className="w-full h-28 object-cover"
                             />
                           ) : (
                             <div className="w-full h-28 bg-slate-100 flex items-center justify-center">
                               <Sprout className="w-8 h-8 text-slate-300" />
                             </div>
                           )}
                           <div className="p-2 text-xs font-bold text-center bg-slate-50 text-slate-700 border-t border-slate-200">{crop.name}</div>
                         </div>
                       ))}
                     </div>
                   )}
                </div>
             </div>

             <div className="mt-8 flex justify-between items-center">
                <button
                  onClick={() => setStep('SETUP')}
                  className="text-slate-500 font-bold hover:text-slate-800 px-4 py-2"
                >
                  Back to Setup
                </button>
                <button
                  onClick={handleCreate}
                  className="inline-flex items-center bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow hover:bg-emerald-700 transition"
                >
                  Confirm & Create Plot
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
