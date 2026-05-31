import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export type User = {
  firstName: string;
  lastName: string;
  email: string;
  number: string;
};

export type SoilType = 'Loamy' | 'Sandy' | 'Clay' | 'Peaty' | 'Chalky' | 'Silty';
export type CropStatus = 'Growing' | 'Ready to Harvest' | 'Harvested';

export type Plot = {
  id: string;
  name: string;
  polygon: Array<{ lat: number; lng: number }>;
  soilType: SoilType;
  cropIds: string[];
  status: CropStatus;
  plantedAt: string;
  waterNeeds: number; // e.g. 1-100%
  temperature: number; // current temp C
  lastWatered?: string;
  lastFertilized?: string;
};

interface FarmStore {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  plots: Plot[];
  addPlot: (plot: Omit<Plot, 'id' | 'status' | 'plantedAt' | 'waterNeeds' | 'temperature'>) => void;
  harvestPlot: (id: string) => void;
  updatePlotSimulatedData: (id: string, temp: number, water: number) => void;
  waterPlot: (id: string) => void;
  fertilizePlot: (id: string) => void;
  undoWaterPlot: (id: string) => void;
  undoFertilizePlot: (id: string) => void;
}

export const useStore = create<FarmStore>((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  plots: [
    {
      id: 'mock-plot-1',
      name: 'North Field Alpha',
      polygon: [
        { lat: 14.5995, lng: 120.9842 },
        { lat: 14.5995, lng: 120.9852 },
        { lat: 14.5985, lng: 120.9852 },
        { lat: 14.5985, lng: 120.9842 }
      ],
      soilType: 'Loamy',
      cropIds: ['corn'],
      status: 'Growing',
      plantedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      waterNeeds: 65,
      temperature: 28,
    }
  ],
  addPlot: (partial) => set((state) => ({
    plots: [...state.plots, {
      ...partial,
      id: uuidv4(),
      status: 'Growing',
      plantedAt: new Date().toISOString(),
      waterNeeds: Math.floor(Math.random() * 40) + 40,
      temperature: Math.floor(Math.random() * 10) + 22,
    }]
  })),
  harvestPlot: (id) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, status: 'Ready to Harvest' } : p)
  })),
  updatePlotSimulatedData: (id, temp, water) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, temperature: temp, waterNeeds: water } : p)
  })),
  waterPlot: (id) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, lastWatered: new Date().toISOString(), waterNeeds: 100 } : p)
  })),
  undoWaterPlot: (id) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, lastWatered: undefined } : p)
  })),
  fertilizePlot: (id) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, lastFertilized: new Date().toISOString() } : p)
  })),
  undoFertilizePlot: (id) => set((state) => ({
    plots: state.plots.map(p => p.id === id ? { ...p, lastFertilized: undefined } : p)
  }))
}));
