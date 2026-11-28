'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  HelpCircle,
  ShieldCheck,
  Wind,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Layers,
  Thermometer,
  Activity,
  HeartHandshake,
} from 'lucide-react';

interface ArticleItem {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  content: string[];
  sources: { name: string; org: string }[];
}

export function LearnModule() {
  const [expandedId, setExpandedId] = useState<string | null>('aqi_basics');

  const articles: ArticleItem[] = [
    {
      id: 'aqi_basics',
      title: 'Decoding the Indian National Air Quality Index (CPCB AQI)',
      category: 'Air Basics',
      readTime: '3 min read',
      summary: 'Learn how India calculates AQI across 6 health bands using PM2.5, PM10, NO2, SO2, CO, and O3 sub-indices.',
      content: [
        'India’s National Air Quality Index was developed by IIT Kanpur and the Central Pollution Control Board (CPCB) in 2014. It operates on a 0–500 scale grouped into 6 color-coded categories: Good (0-50), Satisfactory (51-100), Moderate (101-200), Poor (201-300), Very Poor (301-400), and Severe (401-500).',
        'Crucial Difference from US AQI: The breakpoint concentrations differ substantially. For example, a PM2.5 level of 120 µg/m³ corresponds to Very Poor in India, while differing on the US EPA scale. Never compare numbers across international scales without converting raw pollutant concentrations.',
        'Dominant Pollutant Principle: Under CPCB standard protocol, the overall AQI represents the highest individual sub-index among measured pollutants (typically PM2.5 or PM10 in northern winter).',
      ],
      sources: [
        { name: 'National Air Quality Index Guidelines', org: 'Central Pollution Control Board (CPCB)' },
        { name: 'MoEFCC National Clean Air Programme (NCAP)', org: 'Govt of India' },
      ],
    },
    {
      id: 'pm25_deep_dive',
      title: 'PM2.5 vs PM10: What Enters Your Bloodstream?',
      category: 'Health Science',
      readTime: '4 min read',
      summary: 'Why fine particulate matter (PM2.5) bypasses nasal hairs, crosses alveolar sacs, and triggers systemic inflammation.',
      content: [
        'PM10 refers to inhalable particles with diameters 10 micrometers and smaller (such as coarse road dust, pollen, and construction debris). These are largely trapped by nasal mucous membranes and upper airways.',
        'PM2.5 refers to fine particles with aerodynamic diameters 2.5 micrometers or smaller (about 30 times finer than a human hair). PM2.5 originates primarily from combustion: vehicular exhaust, biomass burning, and coal-fired plants.',
        'Because PM2.5 is so microscopic, it penetrates deep into the terminal bronchioles and pulmonary alveoli. Ultrafine particles (<0.1 µm) can even pass into the capillary bloodstream, increasing risks of microvascular thrombosis, heart attacks, and asthma flare-ups.',
      ],
      sources: [
        { name: 'WHO Global Air Quality Guidelines 2021', org: 'World Health Organization' },
        { name: 'Indian Chest Society Clinical Statement on Air Pollution', org: 'Indian Chest Society' },
      ],
    },
    {
      id: 'winter_inversion',
      title: 'Why Does Winter Smog Peak at Night and Morning?',
      category: 'Meteorology',
      readTime: '3 min read',
      summary: 'Understanding the atmospheric boundary layer, radiative cooling, and surface temperature inversion in winter.',
      content: [
        'During sunny daytime hours, solar radiation warms the earth’s surface. Warm air rises naturally, creating vertical convection currents that mix surface pollutants into a thick atmospheric boundary layer (often 1000–1500 meters high).',
        'At night during clear winter conditions, the ground cools rapidly by radiative heat loss. The layer of air directly touching the cold soil becomes colder and denser than the air above it — a phenomenon known as Temperature Inversion.',
        'This creates a "thermal atmospheric lid" trapping all vehicle exhaust, municipal smoke, and dust within a shallow layer of just 50 to 150 meters. Pollutant concentrations multiply rapidly between 10:00 PM and 8:00 AM, before afternoon sunshine reheats the ground and re-establishes convective dispersal.',
      ],
      sources: [
        { name: 'Winter Boundary Layer Dynamics over Indo-Gangetic Plains', org: 'India Meteorological Department (IMD)' },
      ],
    },
    {
      id: 'indoor_hazards',
      title: 'The Hidden Threat: Unvented Indoor Combustion',
      category: 'Indoor Sanctuary',
      readTime: '4 min read',
      summary: 'Why incense sticks, mosquito coils, and unvented gas cooking can spike indoor PM2.5 past 1000 µg/m³.',
      content: [
        'Many families believe they are safe once doors are closed. However, research reveals that indoor sources can generate extreme particulate spikes if combustion occurs in unvented rooms.',
        'Incense & Dhoop: A burning agarbatti stick releases ultrafine particulate matter, benzene, and formaldehyde. Multiple studies have shown that continuous indoor incense burning can release fine soot comparable to passive cigarette smoke.',
        'Mosquito Coils: A single smoldering pyrethroid mosquito coil emits fine particulate matter equivalent to approximately 75–100 cigarettes, along with acrolein and respiratory irritants.',
        'Cooking Aerosols: Deep frying, searing, and tadka seasoning without an active chimney exhaust release acrolein and dense aerosolized fatty particulates. Always operate kitchen exhaust during and 10 minutes post cooking.',
      ],
      sources: [
        { name: 'Indoor Air Quality Health Assessment', org: 'National Centre for Disease Control (NCDC)' },
        { name: 'Household Air Pollution and Health', org: 'World Health Organization' },
      ],
    },
    {
      id: 'filtration_myths',
      title: 'Effective Filtration vs Commercial Myths',
      category: 'Technology',
      readTime: '3 min read',
      summary: 'True HEPA vs ozone-producing ionizers, and why cloth bandanas fail against fine PM2.5.',
      content: [
        'True HEPA Filters: Certified HEPA (H13/H14) filters trap 99.97% of particles down to 0.3 micrometers through mechanical interception, impaction, and diffusion. They do not release chemicals.',
        'Dangerous Ionizers & Ozone: Avoid air cleaners that market "plasma ions" or "ozone purification". Ozone is a potent toxic gas that causes direct oxidative damage to pulmonary epithelial cells and exacerbates asthma.',
        'Mask Fit Matters: Surgical masks and cloth bandanas leak significantly around the nose and cheeks (up to 70% inward leakage). Fine PM2.5 flows around the edges. Only tight-fitting, NIOSH-certified N95 or FFP2 respirators with a snug nose clip provide reliable particulate filtration.',
      ],
      sources: [
        { name: 'Guide to Air Cleaners in the Home', org: 'US Environmental Protection Agency (EPA)' },
        { name: 'Advisory on Personal Protective Respirators for Smog', org: 'Ministry of Health & Family Welfare' },
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              BreatheWise Clean-Air Learning Centre
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Clear, peer-reviewed environmental health education for everyday families
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
          Transforming complicated meteorological and medical data into practical daily knowledge. All articles are compiled strictly from official public-health and environmental guidance bodies including CPCB, WHO, MoHFW, and NCDC.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {articles.map((art) => {
          const isExpanded = expandedId === art.id;
          return (
            <div
              key={art.id}
              className="glass-panel rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : art.id)}
                className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      {art.category}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {art.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {art.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {art.summary}
                  </p>
                </div>

                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                  {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {art.content.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {/* Sources Footer */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-bold text-slate-700 dark:text-slate-300">Sources & Reference Documents:</span>
                    {art.sources.map((src, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-[11px] font-medium"
                      >
                        {src.name} ({src.org})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
