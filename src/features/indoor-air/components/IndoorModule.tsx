'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import {
  calculateRequiredCadr,
  evaluateRoomAssessment,
  getFilterStatus,
  getVerifiedIaqHacks,
} from '@/lib/environmental/indoor-calculator';
import type { IndoorRoomConfig } from '@/types';
import {
  Home,
  Plus,
  Trash2,
  Wind,
  Calculator,
  Filter,
  Info,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

export function IndoorModule() {
  const {
    reading,
    indoorRooms,
    addIndoorRoom,
    updateIndoorRoom,
    removeIndoorRoom,
    filterTrackers,
    addFilterTracker,
    resetFilterTracker,
    removeFilterTracker,
    showToast,
  } = useApp();

  const [selectedRoomId, setSelectedRoomId] = useState<string>(indoorRooms[0]?.id || 'room_kitchen');
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomType, setNewRoomType] = useState<IndoorRoomConfig['type']>('study');
  const [newRoomArea, setNewRoomArea] = useState(140);

  // CADR Calculator inputs
  const [cadrArea, setCadrArea] = useState(180);
  const [cadrHeight, setCadrHeight] = useState(9.5);
  const [cadrAch, setCadrAch] = useState(4.8);
  const [userPurifierCadr, setUserPurifierCadr] = useState(320);

  // Filter tracker form
  const [newFilterModel, setNewFilterModel] = useState('');
  const [newFilterRoom, setNewFilterRoom] = useState('Bedroom');

  const activeRoom = indoorRooms.find((r) => r.id === selectedRoomId) || indoorRooms[0];
  const cadrResult = calculateRequiredCadr(cadrArea, cadrHeight, cadrAch);
  const roomAssessments = indoorRooms.map((r) => ({
    room: r,
    assessment: evaluateRoomAssessment(r, reading.aqi),
  }));
  const avgScore =
    roomAssessments.length > 0
      ? Math.round(roomAssessments.reduce((acc, item) => acc + item.assessment.score, 0) / roomAssessments.length)
      : 0;

  const activeAssessment = activeRoom ? evaluateRoomAssessment(activeRoom, reading.aqi) : null;

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    const room: IndoorRoomConfig = {
      id: `room_${Date.now()}`,
      name: newRoomName.trim(),
      type: newRoomType,
      areaSqFt: newRoomArea,
      ceilingHeightFt: 9.5,
      occupancy: 2,
      ventilationType: 'natural_window',
      windowsCount: 1,
      hasAirPurifier: false,
      sources: {
        cookingSmoke: false,
        tobaccoSmoke: false,
        dustResuspension: false,
        chemicalCleaners: false,
        incenseOrCoils: false,
        moistureMould: false,
        outdoorInfiltration: reading.aqi > 200,
      },
    };
    addIndoorRoom(room);
    setSelectedRoomId(room.id);
    setNewRoomName('');
    setShowAddRoom(false);
    showToast(`Added room: ${room.name}`);
  };

  const toggleSource = (sourceKey: keyof IndoorRoomConfig['sources']) => {
    if (!activeRoom) return;
    updateIndoorRoom({
      ...activeRoom,
      sources: {
        ...activeRoom.sources,
        [sourceKey]: !activeRoom.sources[sourceKey],
      },
    });
  };

  const handleAddFilter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFilterModel.trim()) return;
    addFilterTracker({
      id: `flt_${Date.now()}`,
      roomName: newFilterRoom,
      purifierModel: newFilterModel.trim(),
      installedDate: new Date().toISOString().slice(0, 10),
      replacementIntervalDays: 180,
    });
    setNewFilterModel('');
    showToast('Added HEPA filter maintenance reminder');
  };

  // Ventilation decision strictly considers outdoor AQI + weather, not merely daytime!
  const ventilationAdvice =
    reading.aqi <= 100
      ? 'Outdoor AQI is Good/Satisfactory. Cross-ventilation is safe now.'
      : reading.aqi <= 200
      ? 'Moderate Outdoor AQI: Open windows only briefly (15–20 min) during peak afternoon thermal mixing (1:30–3:30 PM).'
      : 'High Outdoor Smog (AQI > 200): Keep exterior windows sealed. Rely on exhaust fans during cooking and HEPA recirculation.';

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Assessment Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Indoor Air Sanctuary & CADR Intelligence
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Room-by-room source audit, purifier sizing calculator & filter maintenance tracker
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 text-right">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">
                Questionnaire Assessment Score
              </span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                {avgScore} / 100
              </span>
            </div>
          </div>
        </div>

        {/* Honest Measurement Disclaimer */}
        <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
          <Info className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Assessment Transparency:</strong> This score is derived from your household questionnaire and outdoor AQI infiltration risk — it is <strong>not</strong> a direct indoor PM2.5 or CO₂ sensor measurement.
          </p>
        </div>

        {/* Dynamic Ventilation Banner */}
        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs flex items-center gap-2.5">
          <Wind className="h-4 w-4 text-sky-600 shrink-0" />
          <span>
            <strong>Ventilation Planner (Outdoor AQI {reading.aqi}):</strong> {ventilationAdvice}
          </span>
        </div>
      </div>

      {/* Room Switcher + Add Room */}
      <div className="flex flex-wrap items-center gap-2">
        {indoorRooms.map((r) => (
          <button
            key={r.id}
            onClick={() => setSelectedRoomId(r.id)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition border ${
              activeRoom?.id === r.id
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800'
            }`}
          >
            {r.name} ({r.areaSqFt} sq ft)
          </button>
        ))}
        <button
          onClick={() => setShowAddRoom(!showAddRoom)}
          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-2xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-3.5 w-3.5" /> Add Room
        </button>
      </div>

      {showAddRoom && (
        <form
          onSubmit={handleCreateRoom}
          className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3"
        >
          <input
            type="text"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            placeholder="Room Name (e.g. Study Room, Kids Bedroom)"
            className="sm:col-span-5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
            required
          />
          <select
            value={newRoomType}
            onChange={(e) => setNewRoomType(e.target.value as IndoorRoomConfig['type'])}
            className="sm:col-span-3 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
          >
            <option value="study">Study Room</option>
            <option value="kids">Children&apos;s Room</option>
            <option value="bedroom">Bedroom</option>
            <option value="living">Living Room</option>
            <option value="kitchen">Kitchen</option>
            <option value="custom">Custom Room</option>
          </select>
          <input
            type="number"
            min={50}
            max={1500}
            value={newRoomArea}
            onChange={(e) => setNewRoomArea(Number(e.target.value))}
            className="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
          />
          <button
            type="submit"
            className="sm:col-span-2 py-2 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Create
          </button>
        </form>
      )}

      {/* Active Room Assessment & Controls */}
      {activeRoom && activeAssessment && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {activeRoom.name} — Source & Ventilation Audit
                </h3>
                <p className="text-xs text-slate-500">
                  Score: <strong>{activeAssessment.score}/100</strong> ({activeAssessment.label})
                </p>
              </div>
              {indoorRooms.length > 1 && (
                <button
                  onClick={() => removeIndoorRoom(activeRoom.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                  title="Delete room"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Room Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Area (sq ft)</label>
                <input
                  type="number"
                  value={activeRoom.areaSqFt}
                  onChange={(e) =>
                    updateIndoorRoom({ ...activeRoom, areaSqFt: Number(e.target.value) || 100 })
                  }
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Ventilation Type</label>
                <select
                  value={activeRoom.ventilationType}
                  onChange={(e) =>
                    updateIndoorRoom({
                      ...activeRoom,
                      ventilationType: e.target.value as IndoorRoomConfig['ventilationType'],
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-semibold"
                >
                  <option value="natural_window">Natural Window</option>
                  <option value="exhaust_fan">Exhaust Chimney/Fan</option>
                  <option value="ac_recirculate">AC Recirculate</option>
                  <option value="hepa_filtered">Sealed + HEPA</option>
                </select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 w-full cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeRoom.hasAirPurifier}
                    onChange={(e) =>
                      updateIndoorRoom({ ...activeRoom, hasAirPurifier: e.target.checked })
                    }
                    className="h-4 w-4 accent-emerald-600"
                  />
                  <span className="font-semibold text-[11px]">Has HEPA Purifier</span>
                </label>
              </div>
            </div>

            {/* Pollution Sources Checkboxes */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Toggle Present Indoor Risk Factors:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { key: 'cookingSmoke' as const, label: 'Unvented Cooking Smoke / Tadka' },
                  { key: 'incenseOrCoils' as const, label: 'Incense Sticks / Mosquito Coils' },
                  { key: 'dustResuspension' as const, label: 'Dry Brooming / Dust Resuspension' },
                  { key: 'chemicalCleaners' as const, label: 'Aerosol Sprays / Fragranced Cleaners' },
                  { key: 'tobaccoSmoke' as const, label: 'Indoor Tobacco / Vaping Smoke' },
                  { key: 'moistureMould' as const, label: 'Dampness / Visible Mould Risk' },
                  { key: 'outdoorInfiltration' as const, label: 'Drafty Door/Window Gaps' },
                ].map((src) => (
                  <label
                    key={src.key}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                      activeRoom.sources[src.key]
                        ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 font-semibold'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={activeRoom.sources[src.key]}
                      onChange={() => toggleSource(src.key)}
                      className="h-4 w-4 accent-rose-600"
                    />
                    <span>{src.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Score Explanation */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5 text-[11px]">
              <div className="font-bold text-slate-800 dark:text-slate-200">Score Breakdown:</div>
              {activeAssessment.deductions.map((d, i) => (
                <div key={i} className="text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> {d}
                </div>
              ))}
              {activeAssessment.positiveFactors.map((p, i) => (
                <div key={i} className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> {p}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: CADR Purifier Calculator + Filter Reminders (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Air Purifier CADR Calculator */}
            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Calculator className="h-4 w-4 text-emerald-600" />
                Air Purifier CADR Sizing Calculator
              </h3>

              <div className="grid grid-cols-3 gap-2 text-xs">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Area (sq ft)</label>
                  <input
                    type="number"
                    value={cadrArea}
                    onChange={(e) => setCadrArea(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Height (ft)</label>
                  <input
                    type="number"
                    step="0.5"
                    value={cadrHeight}
                    onChange={(e) => setCadrHeight(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Target ACH</label>
                  <input
                    type="number"
                    step="0.2"
                    value={cadrAch}
                    onChange={(e) => setCadrAch(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300 block">
                    Required Purifier CADR
                  </span>
                  <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
                    {cadrResult.requiredCadrM3h} m³/h
                  </span>
                  <span className="text-[11px] text-emerald-600 block">
                    (~{cadrResult.requiredCadrCfm} CFM • Vol: {cadrResult.volumeCubicMeters} m³)
                  </span>
                </div>
              </div>

              {/* Manual Purifier Spec Comparison */}
              <div className="space-y-1.5 text-xs">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 block">
                  Compare Your Purifier Spec (m³/h CADR):
                </label>
                <input
                  type="number"
                  value={userPurifierCadr}
                  onChange={(e) => setUserPurifierCadr(Number(e.target.value))}
                  className="w-full px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold"
                />
                <p className="text-[11px] text-slate-500">
                  {userPurifierCadr >= cadrResult.requiredCadrM3h
                    ? `✓ Sufficient: Achieves ~${((userPurifierCadr / cadrResult.volumeCubicMeters)).toFixed(1)} ACH in this room.`
                    : `⚠ Undersized for ${cadrAch} ACH: Achieves ~${((userPurifierCadr / cadrResult.volumeCubicMeters)).toFixed(1)} ACH.`}
                </p>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">{cadrResult.assumptions}</p>
            </div>

            {/* Filter Replacement Tracker */}
            <div className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Filter className="h-4 w-4 text-sky-600" />
                HEPA Filter Maintenance Reminders
              </h3>

              <div className="space-y-2">
                {filterTrackers.map((flt) => {
                  const st = getFilterStatus(flt);
                  return (
                    <div
                      key={flt.id}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {flt.roomName} — {flt.purifierModel}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            st.status === 'Replace Due'
                              ? 'bg-rose-100 text-rose-700'
                              : st.status === 'Inspect Soon'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {st.status} ({st.daysRemaining}d left)
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-sky-600"
                          style={{ width: `${st.percentUsed}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>Installed: {flt.installedDate}</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => resetFilterTracker(flt.id)}
                            className="text-emerald-600 hover:underline flex items-center gap-0.5"
                          >
                            <RotateCcw className="h-3 w-3" /> Replaced Today
                          </button>
                          <button
                            onClick={() => removeFilterTracker(flt.id)}
                            className="text-rose-500 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleAddFilter} className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={newFilterModel}
                  onChange={(e) => setNewFilterModel(e.target.value)}
                  placeholder="Purifier model (e.g. Room HEPA)"
                  className="flex-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
                  required
                />
                <input
                  type="text"
                  value={newFilterRoom}
                  onChange={(e) => setNewFilterRoom(e.target.value)}
                  placeholder="Room"
                  className="w-24 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold"
                >
                  Add
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Evidence-Based Low-Cost IAQ Hacks & DIY Corsi-Rosenthal Guide */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Verified Low-Cost Indoor Clean-Air Hacks & Myth Busters
          </h3>
          <p className="text-xs text-slate-500">
            Calibrated for your calculated room volume ({cadrResult.volumeCubicMeters} m³)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {getVerifiedIaqHacks(cadrResult.volumeCubicMeters).map((hack) => (
            <div
              key={hack.title}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                    {hack.tag}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-500">{hack.cost}</span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">{hack.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-300">{hack.description}</p>
                <ul className="space-y-1 text-[11px] text-slate-500 list-disc pl-4">
                  {hack.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
