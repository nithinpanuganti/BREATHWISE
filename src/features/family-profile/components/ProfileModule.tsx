'use client';

import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { FamilyProfile } from '@/types';
import { PRESET_PROFILES, DEFAULT_PROFILE } from '@/lib/constants/profiles-preset';
import {
  UserCog,
  MapPin,
  Users,
  Briefcase,
  Home,
  Sliders,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

export function ProfileModule() {
  const { profile, setProfile, loadPresetProfile, showToast, setActiveTab } = useApp();
  const [formData, setFormData] = useState<FamilyProfile>(profile);
  const [activeStep, setActiveStep] = useState<'presets' | 'location' | 'family' | 'lifestyle' | 'home' | 'preferences'>('presets');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formData);
    showToast('Family profile saved! Routine & recommendations updated.');
    setActiveTab('dashboard');
  };

  const handleReset = () => {
    setFormData(DEFAULT_PROFILE);
    setProfile(DEFAULT_PROFILE);
    showToast('Profile reset to default profile.');
  };

  const updateNested = (category: keyof FamilyProfile, field: string, val: unknown) => {
    setFormData((prev) => ({
      ...prev,
      [category]: {
        ...(typeof prev[category] === 'object' && prev[category] !== null ? prev[category] : {}),
        [field]: val,
      },
    }));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <UserCog className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Family Profile & Environmental Onboarding
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Personalizes safety constraints, daily routines, indoor audits, and impact calculations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 transition flex items-center gap-1.5"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-200 flex items-start gap-2.5">
          <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Privacy Guarantee:</strong> BreatheWise stores your family preferences exclusively inside your local browser storage. We never collect precise street addresses, national IDs, or sensitive medical histories.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'presets', label: 'Competition Presets (A-E)', icon: Sparkles },
          { id: 'location', label: '1. Location', icon: MapPin },
          { id: 'family', label: '2. Family & Health', icon: Users },
          { id: 'lifestyle', label: '3. Commute & Routine', icon: Briefcase },
          { id: 'home', label: '4. Home Environment', icon: Home },
          { id: 'preferences', label: '5. Budget & Preferences', icon: Sliders },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeStep === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveStep(tab.id as typeof activeStep)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:bg-slate-100'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        {/* Step 0: Competition Presets */}
        {activeStep === 'presets' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                PromptWars Competition Test Personas
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Select any profile below to instantly simulate dynamic differences in safety recommendations, daily routines, and budgets:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {Object.entries(PRESET_PROFILES).map(([key, p]) => (
                <div
                  key={key}
                  className={`p-5 rounded-2xl border transition-all text-xs space-y-2 flex flex-col justify-between ${
                    profile.id === p.id
                      ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white text-sm">
                        {p.name}
                      </span>
                      {profile.id === p.id && (
                        <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.5 rounded-full">
                          Active Profile
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 font-medium">
                      {p.location.city} • {p.home.residenceType} • {p.preferences.budgetTier} budget
                    </p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {p.composition.notes}
                    </p>
                    <div className="pt-1 text-[11px] text-slate-500 space-y-0.5">
                      <div>• Composition: {p.composition.adults} Adults, {p.composition.children} Children, {p.composition.elderly} Seniors</div>
                      <div>• Transport: {p.lifestyle.primaryTransport.replace('_', ' ')} ({p.lifestyle.averageCommuteKm} km)</div>
                      <div>• Purifiers: {p.home.airPurifiersCount} • Exhaust: {p.home.kitchenExhaust ? 'Yes' : 'No'}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      loadPresetProfile(key);
                      setFormData(PRESET_PROFILES[key]);
                    }}
                    className={`mt-3 w-full py-2 rounded-xl font-bold transition text-xs ${
                      profile.id === p.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {profile.id === p.id ? 'Currently Active' : `Load ${p.name.split(' ')[0]}`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Location */}
        {activeStep === 'location' && (
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Residential Location
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">City / Metropolitan Area:</label>
                <input
                  type="text"
                  value={formData.location.city}
                  onChange={(e) => updateNested('location', 'city', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">State / Province:</label>
                <input
                  type="text"
                  value={formData.location.state}
                  onChange={(e) => updateNested('location', 'state', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Neighbourhood / Zone (Optional):</label>
                <input
                  type="text"
                  value={formData.location.neighbourhood || ''}
                  onChange={(e) => updateNested('location', 'neighbourhood', e.target.value)}
                  placeholder="e.g. Anand Vihar, Cyber City, Salt Lake"
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Save Location
              </button>
            </div>
          </form>
        )}

        {/* Step 2: Family & Health */}
        {activeStep === 'family' && (
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Family Composition & Sensitivities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Number of Adults:</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.composition.adults}
                  onChange={(e) => updateNested('composition', 'adults', parseInt(e.target.value) || 1)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Children (&lt; 14 yrs):</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={formData.composition.children}
                  onChange={(e) => updateNested('composition', 'children', parseInt(e.target.value) || 0)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Elderly (&gt; 65 yrs):</label>
                <input
                  type="number"
                  min="0"
                  max="10"
                  value={formData.composition.elderly}
                  onChange={(e) => updateNested('composition', 'elderly', parseInt(e.target.value) || 0)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.composition.hasVulnerableMembers}
                  onChange={(e) => updateNested('composition', 'hasVulnerableMembers', e.target.checked)}
                  className="h-4 w-4 rounded text-emerald-600 accent-emerald-600"
                />
                <span>Family member has asthma, allergies, or cardiovascular sensitivity</span>
              </label>

              {formData.composition.hasVulnerableMembers && (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
                  Strict safety rules will activate: Morning outdoor jogs suspended when AQI &gt; 200, N95 respirators advised.
                </div>
              )}
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Save Family Details
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Lifestyle */}
        {activeStep === 'lifestyle' && (
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Daily Lifestyle & Commute Habits
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Work Setup:</label>
                <select
                  value={formData.lifestyle.workSetup}
                  onChange={(e) => updateNested('lifestyle', 'workSetup', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="office">Office / On-Site Commuter</option>
                  <option value="wfh">Work From Home (WFH)</option>
                  <option value="hybrid">Hybrid (2-3 days office)</option>
                  <option value="outdoor">Outdoor / Field Supervisor</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Primary Commuting Vehicle:</label>
                <select
                  value={formData.lifestyle.primaryTransport}
                  onChange={(e) => updateNested('lifestyle', 'primaryTransport', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="car_petrol">Private Petrol Car</option>
                  <option value="car_diesel">Private Diesel Car</option>
                  <option value="car_cng">CNG Car</option>
                  <option value="ev_car">Electric Car (EV)</option>
                  <option value="two_wheeler">Two-Wheeler (Motorcycle/Scooter)</option>
                  <option value="bus">Public Transit Bus</option>
                  <option value="metro">Metro / Suburban Train</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Average Commute Distance (km one-way):</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.lifestyle.averageCommuteKm}
                  onChange={(e) => updateNested('lifestyle', 'averageCommuteKm', parseInt(e.target.value) || 10)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Outdoor Exercise Habits:</label>
                <select
                  value={formData.lifestyle.exerciseHabit}
                  onChange={(e) => updateNested('lifestyle', 'exerciseHabit', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="early_morning_outdoor">Early Morning Outdoor Jog/Walk (6-8 AM)</option>
                  <option value="evening_outdoor">Evening Outdoor Walk (6-8 PM)</option>
                  <option value="indoor">Indoor Gym / Yoga Only</option>
                  <option value="rarely">Rarely Exercise</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Save Lifestyle Details
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Home Environment */}
        {activeStep === 'home' && (
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Home Environment & Indoor Sources
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Residence Type:</label>
                <select
                  value={formData.home.residenceType}
                  onChange={(e) => updateNested('home', 'residenceType', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="apartment">Multi-Story Apartment</option>
                  <option value="independent_house">Independent House / Villa</option>
                  <option value="dense_urban">Dense Urban Settlement</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Cooking Fuel:</label>
                <select
                  value={formData.home.cookingFuel}
                  onChange={(e) => updateNested('home', 'cookingFuel', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="lpg">LPG Gas Cylinder</option>
                  <option value="png">PNG Piped Natural Gas</option>
                  <option value="induction">Electric Induction Cooktop</option>
                  <option value="biomass_wood">Biomass / Firewood</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Air Purifier Count:</label>
                <input
                  type="number"
                  min="0"
                  max="6"
                  value={formData.home.airPurifiersCount}
                  onChange={(e) => updateNested('home', 'airPurifiersCount', parseInt(e.target.value) || 0)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Window Sealing:</label>
                <select
                  value={formData.home.ventilationSeal}
                  onChange={(e) => updateNested('home', 'ventilationSeal', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="tightly_sealed">Tightly Sealed (UPVC double glazed)</option>
                  <option value="standard">Standard Aluminum / Wooden Windows</option>
                  <option value="drafty">Drafty / Gaps around frames</option>
                </select>
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.home.kitchenExhaust}
                  onChange={(e) => updateNested('home', 'kitchenExhaust', e.target.checked)}
                  className="h-4 w-4 rounded text-emerald-600 accent-emerald-600"
                />
                <span>Kitchen has operational chimney or exhaust fan</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.home.usesIncenseOrMosquitoCoil}
                  onChange={(e) => updateNested('home', 'usesIncenseOrMosquitoCoil', e.target.checked)}
                  className="h-4 w-4 rounded text-emerald-600 accent-emerald-600"
                />
                <span>Home regularly uses agarbatti incense or mosquito coils</span>
              </label>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Save Home Details
              </button>
            </div>
          </form>
        )}

        {/* Step 5: Preferences */}
        {activeStep === 'preferences' && (
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Budget & Sustainability Priorities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Clean-Air Improvement Budget:</label>
                <select
                  value={formData.preferences.budgetTier}
                  onChange={(e) => updateNested('preferences', 'budgetTier', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="free_only">Zero-Cost Free Habits Only (Wet mopping, door towels, timing)</option>
                  <option value="low_cost">Low Cost (N95 masks, window mesh, seals &lt; ₹1,000)</option>
                  <option value="balanced">Balanced (Induction cooktop, single room purifier)</option>
                  <option value="premium">Premium (Multi-room HEPA purifiers, EV mobility)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300">Preferred Language:</label>
                <select
                  value={formData.preferences.preferredLanguage}
                  onChange={(e) => updateNested('preferences', 'preferredLanguage', e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs"
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी (Hindi)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                Save Preferences
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
