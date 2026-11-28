'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/contexts/AppContext';
import { StructuredAiRecommendation } from '@/types';
import {
  Sparkles,
  Send,
  User,
  ShieldAlert,
  Clock,
  DollarSign,
  AlertCircle,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Bot,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text?: string;
  recommendation?: StructuredAiRecommendation;
  provider?: string;
  timestamp: string;
}

export function AssistantModule() {
  const { reading, profile, setProfile, showToast } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [forceDeterministic, setForceDeterministic] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const aiConsentGiven = Boolean(profile.preferences.aiExternalSharingConsent);
  const toggleAiConsent = () => {
    setProfile({
      ...profile,
      preferences: {
        ...profile.preferences,
        aiExternalSharingConsent: !aiConsentGiven,
      },
    });
    showToast(
      !aiConsentGiven
        ? 'Enabled external Gemini AI personalization (generalized context only, no PII)'
        : 'Switched to local-only deterministic safety recommendations'
    );
  };

  // Initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: `Namaste! I am BreatheWise, your family's clean-air intelligence assistant. I am currently monitoring air quality for **${reading.locationName}** (AQI ${reading.aqi}, **${reading.band.label}**) customized for **${profile.name}**. How can I assist your family today?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [messages.length, reading.locationName, reading.aqi, reading.band.label, profile.name]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input.trim();
    if (!textToSend || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          profile,
          reading,
          aiConsentGiven,
          forceDeterministic,
        }),
      });

      if (!res.ok) {
        throw new Error('Assistant API returned an error');
      }

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        sender: 'assistant',
        recommendation: data.recommendation,
        provider: data.provider,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      showToast('Could not complete request; generated fallback recommendation.');
    } finally {
      setIsTyping(false);
    }
  };

  const sampleQuestions = [
    'Is it safe to go jogging today?',
    'What should my children do during a severe pollution day?',
    'When is the best time to ventilate our house?',
    'How can I improve my bedroom air quality on a budget?',
    'Should we buy an air purifier or use other methods?',
    'Explain today’s PM2.5 level in simple language.',
  ];

  return (
    <div className="max-w-5xl mx-auto flex flex-col h-[calc(100vh-140px)] min-h-[550px] pb-6">
      {/* Top Header Card */}
      <div className="glass-panel p-4 rounded-2xl mb-3 space-y-2.5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                BreatheWise Clean-Air Advisor
              </h2>
              <p className="text-[11px] text-slate-500">
                {forceDeterministic || !aiConsentGiven
                  ? 'Local Deterministic Safety Engine (Zero external data sent)'
                  : 'Hybrid Gemini 2.0 Flash + Safety Constraints'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAiConsent}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                aiConsentGiven
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-300'
              }`}
            >
              {aiConsentGiven ? 'External AI Consent: Granted' : 'Grant External AI Consent'}
            </button>
            <button
              type="button"
              onClick={() => setForceDeterministic(!forceDeterministic)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                forceDeterministic
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {forceDeterministic ? 'Offline Rules Only: ON' : 'Offline Rules Only: OFF'}
            </button>
          </div>
        </div>
        <div className="text-[10px] text-slate-500 dark:text-slate-400">
          Privacy Notice: When external AI consent is granted, only city, generalized household size, and AQI context are sent (never your name or residential address).
        </div>
      </div>

      {/* Removed old header shell */}
      <div className="hidden">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                BreatheWise GenAI Advisor
              </h2>
              <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                Safety-Verified
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Personalized for {profile.name} | Context: AQI {reading.aqi} ({reading.band.label}) in {reading.locationName}
            </p>
          </div>
        </div>

        <button
          onClick={() =>
            setMessages([
              {
                id: 'welcome_reset',
                sender: 'assistant',
                text: `Conversation restarted. Ready to answer your questions regarding daily clean-air routines, bedroom protection, and low-emission choices!`,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ])
          }
          className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1"
          title="Reset conversation"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            {/* Avatar */}
            <div
              className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                msg.sender === 'user'
                  ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[85%] sm:max-w-[78%] ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
              {msg.text && (
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-emerald-600 text-white rounded-tr-none'
                      : 'glass-panel text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className={`text-[10px] block mt-1.5 opacity-70 ${msg.sender === 'user' ? 'text-white' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>
              )}

              {/* Structured Recommendation Card */}
              {msg.recommendation && (
                <div className="glass-panel p-5 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-800 space-y-3.5 shadow-sm">
                  {/* Card Header: Summary + Risk Badge */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                            msg.recommendation.riskCategory === 'Severe'
                              ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                              : msg.recommendation.riskCategory === 'High'
                              ? 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300'
                              : msg.recommendation.riskCategory === 'Moderate'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          }`}
                        >
                          Risk: {msg.recommendation.riskCategory}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          Confidence: {msg.recommendation.confidenceLevel}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                        {msg.recommendation.summary}
                      </h4>
                    </div>
                    {msg.provider && (
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono self-start sm:self-auto">
                        Engine: {msg.provider}
                      </span>
                    )}
                  </div>

                  {/* Pollution Context */}
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                    &ldquo;{msg.recommendation.pollutionContext}&rdquo;
                  </p>

                  {/* Recommended Action Box */}
                  <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" /> Recommended Action
                    </div>
                    <p className="font-medium text-slate-800 dark:text-slate-200">
                      {msg.recommendation.recommendedAction}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-emerald-700 dark:text-emerald-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> Time: {msg.recommendation.recommendedTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" /> Cost: {msg.recommendation.estimatedCost}
                      </span>
                    </div>
                  </div>

                  {/* Scientific & Environmental Reason */}
                  <div className="text-xs space-y-1">
                    <strong className="text-slate-900 dark:text-white block font-semibold">
                      Scientific Justification:
                    </strong>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {msg.recommendation.reason}
                    </p>
                  </div>

                  {/* Benefit & Alternative */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                        Practical Health Benefit:
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">
                        {msg.recommendation.practicalBenefit}
                      </span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                      <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                        Alternative Choice:
                      </span>
                      <span className="text-slate-700 dark:text-slate-200">
                        {msg.recommendation.alternativeAction}
                      </span>
                    </div>
                  </div>

                  {/* Official Source References */}
                  {msg.recommendation.sourceReferences && msg.recommendation.sourceReferences.length > 0 && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                      <BookOpen className="h-3 w-3" />
                      <span>Guidance Sources:</span>
                      {msg.recommendation.sourceReferences.map((ref, idx) => (
                        <span key={idx} className="bg-slate-200 dark:bg-slate-800 px-1.5 py-0.5 rounded font-medium">
                          {ref}
                        </span>
                      ))}
                    </div>
                  )}

                  <span className="text-[10px] block text-slate-400 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
              <Bot className="h-4 w-4 animate-spin" />
            </div>
            <div className="glass-panel px-4 py-3 rounded-2xl rounded-tl-none text-xs text-slate-500 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-600 animate-ping" />
              Evaluating CPCB air quality and safety rules...
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Chips */}
      <div className="overflow-x-auto pb-2 flex items-center gap-2">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-800 dark:hover:text-emerald-300 border border-slate-200 dark:border-slate-700 transition"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="glass-panel p-2 rounded-2xl flex items-center gap-2 border border-slate-200 dark:border-slate-800"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask about routines, safe ventilation, or children protection...`}
          className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isTyping}
          className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white transition shadow-sm"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
