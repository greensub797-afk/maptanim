import { useState, useEffect } from "react";
import { useStore } from "../store";
import { CROP_DATA } from "../data";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  ChevronDown,
} from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  getDay,
  parseISO,
} from "date-fns";
import { cn } from "../lib/utils";
import { Link, useLocation } from "react-router-dom";

export default function Calendar() {
  const plots = useStore((state) => state.plots);
  const user = useStore((state) => state.user);
  const location = useLocation();
  const [currentDate, setCurrentDate] = useState(() => {
    if (location.state && location.state.date) {
      return new Date(location.state.date);
    }
    return new Date();
  });

  useEffect(() => {
    if (location.state && location.state.date) {
      setCurrentDate(new Date(location.state.date));
    }
  }, [location.state]);

  const harvestEvents = plots.map((plot) => {
    const crops = plot.cropIds
      .map((id) => CROP_DATA.find((c) => c.id === id))
      .filter(Boolean) as typeof CROP_DATA;
    const primaryCrop = crops[0];
    const cropNames = crops.map((c) => c.name).join(", ");
    const plantedDate = parseISO(plot.plantedAt);
    const harvestDate = primaryCrop
      ? addDays(plantedDate, primaryCrop.daysToHarvest)
      : addDays(plantedDate, 30); // fallback
    return {
      plot,
      harvestDate,
      cropName: cropNames || "Unknown",
    };
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows = [];

  let days = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const cloneDay = day;

      const dayEvents = harvestEvents.filter((event) =>
        isSameDay(event.harvestDate, cloneDay),
      );

      days.push(
        <div
          className={cn(
            "min-h-[120px] p-2 border-b border-r border-slate-100 relative transition-colors",
            !isSameMonth(day, monthStart)
              ? "bg-slate-50/50 text-slate-400"
              : "bg-white text-slate-700 hover:bg-slate-50",
            isSameDay(day, new Date()) ? "" : "",
          )}
          key={day.toString()}
        >
          <div className="flex justify-start items-start">
            <span
              className={cn(
                "text-sm font-medium w-8 h-8 flex items-center justify-center rounded-full mt-1 ml-1",
                isSameDay(day, new Date())
                  ? "bg-emerald-500 text-white font-bold"
                  : "",
              )}
            >
              {formattedDate}
            </span>
          </div>
          <div className="mt-2 space-y-1 px-1">
            {dayEvents.map((event, idx) => (
              <Link
                to={`/plot/${event.plot.id}`}
                key={idx}
                className="block text-[10px] bg-amber-50 border border-amber-200 text-amber-700 px-2 py-1 rounded shadow-sm truncate hover:bg-amber-100 transition-colors"
                title={`${event.plot.name} (${event.cropName})`}
              >
                <div className="w-2 h-2 rounded-full bg-amber-500 inline-block mr-1"></div>
                <span className="font-bold">Harvest:</span> {event.cropName}
              </Link>
            ))}
          </div>
        </div>,
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="grid grid-cols-7" key={day.toString()}>
        {days}
      </div>,
    );
    days = [];
  }

  const weekDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  return (
    <div className="p-8 max-w-6xl mx-auto font-sans h-full flex flex-col bg-white">
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-emerald-500" />
            Agricultural Calendar
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Automated planting and harvesting schedules based on crop
            lifecycles.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white">
            <span className="font-medium">{user?.firstName || "jason"}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>
          <button className="bg-emerald-50 text-emerald-700 font-bold px-4 py-2 rounded-lg text-sm transition-colors hover:bg-emerald-100 border border-emerald-100">
            Harvest & Tasks
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">
            {format(currentDate, "MMMM yyyy")}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={prevMonth}
              className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              className="px-4 h-8 rounded border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 transition-colors bg-white"
            >
              Today
            </button>
            <button
              onClick={nextMonth}
              className="w-8 h-8 rounded border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 border-b border-slate-100 bg-white">
          {weekDays.map((dayText) => (
            <div
              key={dayText}
              className="py-4 text-center text-[11px] font-bold tracking-wider text-slate-500 border-r border-slate-100 last:border-r-0"
            >
              {dayText}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="border-l border-t border-slate-100">{rows}</div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-slate-600 font-medium">Planting/Sowing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-slate-600 font-medium">Maintenance</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
          <span className="text-slate-600 font-medium">Harvesting</span>
        </div>
      </div>
    </div>
  );
}
