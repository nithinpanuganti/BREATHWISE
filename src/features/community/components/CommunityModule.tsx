'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import type { CommunityGroup, PollutionReport, PollutionReportCategory } from '@/types';
import {
  Users,
  Flame,
  Shield,
  PlusCircle,
  AlertOctagon,
  ThumbsUp,
  MapPin,
  Camera,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export function CommunityModule() {
  const { communityChallenges, toggleChallengeJoin, reading, showToast } = useApp();

  const [groups, setGroups] = useState<CommunityGroup[]>([]);
  const [reports, setReports] = useState<PollutionReport[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCommunityName, setNewCommunityName] = useState('');
  const [newCommunityDesc, setNewCommunityDesc] = useState('');

  // Report form state
  const [showReportForm, setShowReportForm] = useState(false);
  const [repCategory, setRepCategory] = useState<PollutionReportCategory>('garbage_burning');
  const [repLocality, setRepLocality] = useState('');
  const [repDesc, setRepDesc] = useState('');
  const [repPhoto, setRepPhoto] = useState<string | undefined>(undefined);

  useEffect(() => {
    fetch('/api/community')
      .then((r) => r.json())
      .then((data) => {
        if (data.groups) setGroups(data.groups);
        if (data.reports) setReports(data.reports);
      })
      .catch(() => {});
  }, []);

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommunityName.trim()) return;
    const res = await fetch('/api/community', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'create_group',
        name: newCommunityName.trim(),
        city: reading.locationName,
        description: newCommunityDesc.trim(),
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setGroups(data.store.groups);
      setNewCommunityName('');
      setNewCommunityDesc('');
      setShowCreateModal(false);
      showToast('Created and joined new community circle');
    }
  };

  const handleToggleGroup = async (groupId: string) => {
    const res = await fetch('/api/community', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'toggle_group', groupId }),
    });
    if (res.ok) {
      const data = await res.json();
      setGroups(data.store.groups);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 400_000) {
      showToast('Please select a PNG/JPEG/WEBP image under 400 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setRepPhoto(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repLocality.trim() || !repDesc.trim()) return;
    const res = await fetch('/api/community', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'submit_report',
        category: repCategory,
        locality: repLocality.trim(),
        city: reading.locationName,
        description: repDesc.trim(),
        photoDataUrl: repPhoto,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setReports(data.store.reports);
      setRepLocality('');
      setRepDesc('');
      setRepPhoto(undefined);
      setShowReportForm(false);
      showToast('Pollution incident submitted for community verification');
    } else {
      showToast(data.error || 'Could not submit report');
    }
  };

  const handleVerifyReport = async (reportId: string) => {
    const res = await fetch('/api/community', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'verify_report', reportId }),
    });
    if (res.ok) {
      const data = await res.json();
      setReports(data.store.reports);
      showToast('Confirmed community report');
    }
  };

  const totalMembers = groups.reduce((acc, g) => acc + g.memberCount, 0);
  const totalCo2Saved = communityChallenges.reduce((acc, c) => acc + c.totalKgCo2Saved, 0);

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Community Clean-Air Network & Incident Reporting
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Server-persisted neighbourhood circles, collective challenges & civic pollution reports
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setShowReportForm(!showReportForm)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition shadow-sm"
            >
              <AlertOctagon className="h-4 w-4" /> Report Pollution Incident
            </button>
            <button
              onClick={() => setShowCreateModal(!showCreateModal)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 transition shadow-sm"
            >
              <PlusCircle className="h-4 w-4 text-emerald-500" /> New Community Circle
            </button>
          </div>
        </div>

        {/* Aggregated Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <span className="text-[11px] font-semibold text-slate-500 block">Community Members</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{totalMembers}</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <span className="text-[11px] font-semibold text-slate-500 block">Estimated Collective CO₂e Saved</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
              {(totalCo2Saved / 1000).toFixed(2)} tons
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <span className="text-[11px] font-semibold text-slate-500 block">Active Incident Reports</span>
            <div className="text-2xl font-black text-rose-600 dark:text-rose-400">{reports.length}</div>
          </div>
        </div>

        {/* Privacy & Verification Boundary Notice */}
        <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2.5">
          <Shield className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
          <p className="text-[11px] leading-relaxed">
            <strong>Privacy & Data Separation:</strong> Reporter identities and residential addresses are never published. Community incident reports are clearly labeled as unverified user observations and kept strictly separate from official CPCB/Open-Meteo sensor readings.
          </p>
        </div>
      </div>

      {/* Create Circle Form */}
      {showCreateModal && (
        <form
          onSubmit={handleCreateGroup}
          className="glass-panel p-5 rounded-3xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-12 gap-3"
        >
          <input
            type="text"
            value={newCommunityName}
            onChange={(e) => setNewCommunityName(e.target.value)}
            placeholder="Circle Name (e.g. Koramangala Clean-Air Watch)"
            className="md:col-span-4 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
            required
          />
          <input
            type="text"
            value={newCommunityDesc}
            onChange={(e) => setNewCommunityDesc(e.target.value)}
            placeholder="Short focus description"
            className="md:col-span-6 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
          />
          <button
            type="submit"
            className="md:col-span-2 py-2 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold"
          >
            Create Circle
          </button>
        </form>
      )}

      {/* Submit Pollution Report Form */}
      {showReportForm && (
        <form
          onSubmit={handleSubmitReport}
          className="glass-panel p-5 rounded-3xl border border-rose-200 dark:border-rose-900 space-y-3"
        >
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Report Local Pollution Source (Anonymized)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <select
              value={repCategory}
              onChange={(e) => setRepCategory(e.target.value as PollutionReportCategory)}
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
            >
              <option value="garbage_burning">Garbage / Leaf Burning</option>
              <option value="construction_dust">Uncovered Construction Dust</option>
              <option value="road_dust">Severe Road Dust</option>
              <option value="industrial_pollution">Industrial Plume / Emissions</option>
              <option value="traffic_congestion">Severe Traffic Idling Bottleneck</option>
              <option value="smoke_emissions">Diesel Generator / Smoke</option>
              <option value="other">Other Environmental Concern</option>
            </select>
            <input
              type="text"
              value={repLocality}
              onChange={(e) => setRepLocality(e.target.value)}
              placeholder="Nearest landmark or sector (do not enter home address)"
              className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
              required
            />
          </div>
          <textarea
            value={repDesc}
            onChange={(e) => setRepDesc(e.target.value)}
            placeholder="Describe what you observed (time, visible smoke/dust, duration)..."
            rows={2}
            className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs"
            required
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <Camera className="h-4 w-4 text-slate-500" />
              <span>Optional Photo (&lt;400KB):</span>
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhotoChange} className="text-[11px]" />
            </label>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
            >
              Submit Report
            </button>
          </div>
        </form>
      )}

      {/* Community Circles & Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Circles & Challenges (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="h-4 w-4 text-purple-600" /> Neighbourhood Circles
          </h3>
          {groups.map((grp) => (
            <div key={grp.id} className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{grp.name}</div>
                <p className="text-xs text-slate-500 mt-0.5">{grp.description}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  {grp.city} • {grp.memberCount} members
                </span>
              </div>
              <button
                onClick={() => handleToggleGroup(grp.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 ${
                  grp.joined
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                }`}
              >
                {grp.joined ? 'Joined' : 'Join'}
              </button>
            </div>
          ))}

          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 pt-2">
            <Flame className="h-4 w-4 text-orange-500" /> Active Campaigns
          </h3>
          {communityChallenges.map((c) => (
            <div key={c.id} className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white">{c.title}</span>
                <button
                  onClick={() => toggleChallengeJoin(c.id)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold ${
                    c.isUserJoined ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {c.isUserJoined ? 'Participating' : 'Join'}
                </button>
              </div>
              <p className="text-[11px] text-slate-500">{c.description}</p>
            </div>
          ))}
        </div>

        {/* Citizen Incident Reports (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertOctagon className="h-4 w-4 text-rose-500" /> Neighbourhood Pollution Reports
          </h3>
          {reports.map((rep) => (
            <div key={rep.id} className="glass-panel p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300">
                  {rep.category.replace('_', ' ')}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1">
                  {rep.status === 'Verified' ? <CheckCircle2 className="h-3 w-3 text-emerald-500" /> : <Clock className="h-3 w-3" />}
                  {rep.status} (User Report)
                </span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200">{rep.description}</p>
              {rep.photoDataUrl && (
                <img
                  src={rep.photoDataUrl}
                  alt="Reported pollution evidence"
                  className="rounded-xl max-h-40 object-cover border border-slate-200 dark:border-slate-700"
                />
              )}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {rep.locality}, {rep.city}
                </span>
                <button
                  onClick={() => handleVerifyReport(rep.id)}
                  className="inline-flex items-center gap-1 text-emerald-600 font-semibold hover:underline"
                >
                  <ThumbsUp className="h-3 w-3" /> Confirm ({rep.verifiedByCommunityCount})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
