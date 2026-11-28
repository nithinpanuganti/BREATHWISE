'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  Home,
  Utensils,
  Bed,
  Tv,
  Baby,
  CheckCircle2,
  AlertTriangle,
  Wind,
  ShieldAlert,
  Flame,
  Info,
  Sparkles,
  Layers,
} from 'lucide-react';

interface HazardCheckItem {
  id: string;
  room: 'kitchen' | 'bedroom' | 'living' | 'kids';
  title: string;
  description: string;
  isRiskPresent: boolean;
  severity: 'high' | 'medium' | 'low';
  remedy: string;
  costTier: 'Free' | 'Low' | 'Moderate';
}

export function IndoorModule() {
  const { reading, profile } = useApp();
  const [selectedRoom, setSelectedRoom] = useState<'kitchen' | 'bedroom' | 'living' | 'kids'>('kitchen');

  const [items, setItems] = useState<HazardCheckItem[]>([
    // Kitchen
    {
      id: 'k_exhaust',
      room: 'kitchen',
      title: 'Kitchen Chimney / High-Flow Exhaust Fan',
      description: 'Is a ducted exhaust chimney operated during deep frying, tadka seasoning, and chapati roasting?',
      isRiskPresent: !profile.home.kitchenExhaust,
      severity: 'high',
      remedy: 'Always run exhaust fan 2 minutes before igniting burners and 10 minutes post cooking. Keep kitchen door closed to bedrooms.',
      costTier: 'Free',
    },
    {
      id: 'k_fuel',
      room: 'kitchen',
      title: 'Cooking Fuel Combustion Source',
      description: 'Using traditional firewood, kerosene, or unvented gas burners.',
      isRiskPresent: profile.home.cookingFuel === 'biomass_wood',
      severity: 'high',
      remedy: 'Switch to electric induction cooktop or piped natural gas (PNG/LPG). Never use charcoal or unvented wood chulhas indoors.',
      costTier: 'Low',
    },
    {
      id: 'k_pots',
      room: 'kitchen',
      title: 'Pan Lids & Oil Smoke Containment',
      description: 'Cooking on high heat with open pans releases high concentrations of aerosolized fatty acids.',
      isRiskPresent: true,
      severity: 'medium',
      remedy: 'Use glass or steel lids when frying to condense vaporized cooking oils inside the cookware.',
      costTier: 'Free',
    },

    // Bedroom
    {
      id: 'b_purifier',
      room: 'bedroom',
      title: 'True HEPA Clean Air Delivery',
      description: 'Lack of particulate filtration during 8 hours of nocturnal breathing.',
      isRiskPresent: profile.home.airPurifiersCount === 0,
      severity: 'medium',
      remedy: 'Operate an appropriately sized True HEPA purifier. Avoid ionizers that emit airway-irritating ozone.',
      costTier: 'Moderate',
    },
    {
      id: 'b_door_seal',
      room: 'bedroom',
      title: 'Window & Door Peripheral Infiltration',
      description: 'Gaps under doors and drafty window frames pull in outdoor ambient smog overnight.',
      isRiskPresent: profile.home.ventilationSeal === 'drafty',
      severity: 'medium',
      remedy: 'Install foam weatherstripping tape or place a damp rolled cotton towel at the door bottom threshold.',
      costTier: 'Free',
    },
    {
      id: 'b_dusting',
      room: 'bedroom',
      title: 'Dry Dusting vs Wet Microfiber Mopping',
      description: 'Feather dusters and dry brooms resuspend microscopic settled toxic particles into your breathing zone.',
      isRiskPresent: true,
      severity: 'low',
      remedy: 'Always use a damp microfiber cloth for floor mopping and dusting to trap particulate matter.',
      costTier: 'Free',
    },

    // Living Room
    {
      id: 'l_incense',
      room: 'living',
      title: 'Incense (Agarbatti) & Dhoop Smoke',
      description: 'Burning incense produces particulate emissions and benzene comparable to passive cigarette smoke.',
      isRiskPresent: profile.home.usesIncenseOrMosquitoCoil,
      severity: 'high',
      remedy: 'Switch to flameless electronic LED puja lamps or use essential oil diffusers without combustion.',
      costTier: 'Low',
    },
    {
      id: 'l_mosquito',
      room: 'living',
      title: 'Mosquito Coils & Pyrethroid Mats',
      description: 'One burning mosquito coil releases PM2.5 equivalent to 75-100 conventional cigarettes.',
      isRiskPresent: profile.home.usesIncenseOrMosquitoCoil,
      severity: 'high',
      remedy: 'Use magnetic mesh screen nets on open windows or electric mosquito swatters instead of combustion coils.',
      costTier: 'Low',
    },
    {
      id: 'l_smoking',
      room: 'living',
      title: 'Indoor Tobacco / Hookah Smoke',
      description: 'Thirdhand smoke chemicals linger on upholstery, sofas, and curtains for months.',
      isRiskPresent: profile.home.indoorSmoking,
      severity: 'high',
      remedy: 'Institute a strict 100% smoke-free home rule. Never permit smoking in shared living spaces.',
      costTier: 'Free',
    },

    // Kids Room
    {
      id: 'k_stuffed',
      room: 'kids',
      title: 'Stuffed Toys & Dust Mite Allergens',
      description: 'Excessive soft fabric toys collect dust and fine particulates, triggering nocturnal wheezing.',
      isRiskPresent: true,
      severity: 'medium',
      remedy: 'Wash plush toys monthly in warm water; keep sleeping cot clear of heavy dust-accumulating blankets.',
      costTier: 'Free',
    },
    {
      id: 'k_roadside',
      room: 'kids',
      title: 'Roadside / Traffic Facing Window Exposure',
      description: 'Window directly faces main traffic road or active construction dust.',
      isRiskPresent: profile.home.nearMainRoad || profile.home.nearConstruction,
      severity: 'high',
      remedy: 'Keep street-facing windows sealed during peak traffic (7-11 AM, 6-9 PM). Use blackout thick curtains as a dust barrier.',
      costTier: 'Free',
    },
  ]);

  const toggleRisk = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isRiskPresent: !item.isRiskPresent } : item))
    );
  };

  const roomItems = items.filter((i) => i.room === selectedRoom);
  const totalRisks = items.filter((i) => i.isRiskPresent).length;
  const cleanScore = Math.max(10, Math.round(100 - (totalRisks / items.length) * 80));

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Indoor Air Quality & Household Audit
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Identify and eliminate hidden indoor combustion, smoke, and ventilation vulnerabilities
              </p>
            </div>
          </div>

          {/* Household Health Score */}
          <div className="flex items-center gap-3 bg-slate-100 dark:bg-slate-800/80 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Indoor Score</span>
              <span
                className={`text-2xl font-black ${
                  cleanScore > 75 ? 'text-emerald-600' : cleanScore > 50 ? 'text-amber-500' : 'text-rose-600'
                }`}
              >
                {cleanScore}/100
              </span>
            </div>
            <div className="border-l border-slate-300 dark:border-slate-700 pl-3 text-xs text-slate-600 dark:text-slate-300">
              {totalRisks === 0 ? 'Optimal Clean Sanctuary' : `${totalRisks} Risk Factors Identified`}
            </div>
          </div>
        </div>

        {/* Ventilation Intelligence Banner */}
        <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/60 text-xs text-sky-950 dark:text-sky-200 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sky-800 dark:text-sky-300">
            <Wind className="h-4 w-4" />
            Scientific Ventilation Rule: Never Keep Homes Permanently Sealed 24/7
          </div>
          <p className="leading-relaxed">
            Sealing windows 24/7 traps carbon dioxide (&gt;1500 ppm), humidity, volatile organic compounds (paint, furniture VOCs), and indoor cooking gases.
            In winter, take advantage of the <strong>afternoon thermal mixing window (1:30 PM - 3:30 PM)</strong> when outdoor PM2.5 drops significantly. Conduct a controlled 15-20 minute cross-ventilation, then reseal and resume mechanical filtration before evening inversion re-traps roadside pollution.
          </p>
        </div>

        {/* Scientific Filtration Truths */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <Info className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
            <span>
              <strong>Indoor Plants Myth:</strong> Houseplants improve aesthetics but NASA studies confirm they do NOT remove microscopic PM2.5 smoke. Mechanical HEPA filtration is required.
            </span>
          </div>

          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/40 text-rose-900 dark:text-rose-200 flex items-start gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 mt-0.5" />
            <span>
              <strong>Avoid Ozone Generators:</strong> Do not buy electrostatic ionizers that emit ozone gas. Ozone is a toxic pulmonary irritant that exacerbates asthma.
            </span>
          </div>
        </div>
      </div>

      {/* Room Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'kitchen', label: 'Kitchen', icon: Utensils },
          { id: 'bedroom', label: 'Master Bedroom', icon: Bed },
          { id: 'living', label: 'Living Room', icon: Tv },
          { id: 'kids', label: "Children's Room", icon: Baby },
        ].map((room) => {
          const Icon = room.icon;
          const isActive = selectedRoom === room.id;
          const count = items.filter((i) => i.room === room.id && i.isRiskPresent).length;

          return (
            <button
              key={room.id}
              onClick={() => setSelectedRoom(room.id as typeof selectedRoom)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{room.label}</span>
              {count > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-black">
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Room Checklist */}
      <div className="space-y-4">
        {roomItems.map((item) => (
          <div
            key={item.id}
            className={`glass-panel p-5 sm:p-6 rounded-3xl border transition-all ${
              item.isRiskPresent
                ? 'border-amber-300 dark:border-amber-900/80 bg-amber-50/20 dark:bg-amber-950/10'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                      item.isRiskPresent
                        ? item.severity === 'high'
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {item.isRiskPresent ? `Risk: ${item.severity} severity` : 'Clean / Safe'}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">
                    Fix Cost: {item.costTier}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>

                {/* Practical Remedy */}
                <div className="p-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40 text-xs text-emerald-950 dark:text-emerald-200">
                  <strong className="block font-bold text-emerald-800 dark:text-emerald-300 mb-0.5">
                    Recommended Fix:
                  </strong>
                  <span>{item.remedy}</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => toggleRisk(item.id)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  item.isRiskPresent
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {item.isRiskPresent ? (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5" /> Risk Present (Click to Resolve)
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Resolved / Safe
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
