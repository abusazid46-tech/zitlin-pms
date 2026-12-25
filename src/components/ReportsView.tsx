import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'revenue' | 'kitchen' | 'breakfast' | 'daily'>('revenue');
  const [period, setPeriod] = useState<'today' | 'week' | 'month' | 'custom'>('month');

  return (
    <div className="flex-1 overflow-y-auto p-6 bg-[#f5f7fa] flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-6">
        {/* Module Header Tabs */}
        <div className="flex items-center gap-6 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-500">
          <button
            onClick={() => setActiveTab('revenue')}
            className={`pb-2 border-b-2 transition-all ${
              activeTab === 'revenue' ? 'border-[#5b4a82] text-[#5b4a82]' : 'border-transparent hover:text-slate-800'
            }`}
          >
            Revenue
          </button>
          <button
            onClick={() => setActiveTab('kitchen')}
            className={`pb-2 border-b-2 transition-all ${
              activeTab === 'kitchen' ? 'border-[#5b4a82] text-[#5b4a82]' : 'border-transparent hover:text-slate-800'
            }`}
          >
            Kitchen
          </button>
          <button
            onClick={() => setActiveTab('breakfast')}
            className={`pb-2 border-b-2 transition-all ${
              activeTab === 'breakfast' ? 'border-[#5b4a82] text-[#5b4a82]' : 'border-transparent hover:text-slate-800'
            }`}
          >
            Breakfast
          </button>
          <button
            onClick={() => setActiveTab('daily')}
            className={`pb-2 border-b-2 transition-all ${
              activeTab === 'daily' ? 'border-[#5b4a82] text-[#5b4a82]' : 'border-transparent hover:text-slate-800'
            }`}
          >
            Daily Reports
          </button>
        </div>

        {/* Period Selector */}
        <div className="flex items-center justify-between">
          <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-semibold text-slate-600">
            <button
              onClick={() => setPeriod('today')}
              className={`px-3 py-1 rounded-md transition-all ${period === 'today' ? 'bg-white shadow text-slate-800' : ''}`}
            >
              Today
            </button>
            <button
              onClick={() => setPeriod('week')}
              className={`px-3 py-1 rounded-md transition-all ${period === 'week' ? 'bg-white shadow text-slate-800' : ''}`}
            >
              This week
            </button>
            <button
              onClick={() => setPeriod('month')}
              className={`px-3 py-1 rounded-md transition-all ${period === 'month' ? 'bg-white shadow text-slate-800' : ''}`}
            >
              This month
            </button>
            <button
              onClick={() => setPeriod('custom')}
              className={`px-3 py-1 rounded-md transition-all ${period === 'custom' ? 'bg-white shadow text-slate-800' : ''}`}
            >
              Custom
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>Aug 1, 2026 - Aug 30, 2026 • 30 days</span>
          </div>
        </div>

        {/* Hero Revenue Amount */}
        <div className="flex flex-col items-center justify-center py-4 text-center">
          <span className="text-5xl font-black text-[#2e1d4d] tracking-tight">€84,912</span>
          <p className="text-sm font-bold text-[#5b4a82] mt-2">You earned more than you spent</p>
          <p className="text-xs text-slate-400 mt-1">
            €12,638 of this is tax you'll remit - about <strong className="text-slate-600">€72,274</strong> is truly yours
          </p>
        </div>

        {/* Money In vs Money Out Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#f0f4f9] rounded-xl p-4 flex flex-col justify-between border border-blue-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 uppercase tracking-wider">
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
              <span>Money In</span>
            </div>
            <span className="text-2xl font-black text-slate-800 mt-2">€124,487</span>
          </div>

          <div className="bg-[#fff0f3] rounded-xl p-4 flex flex-col justify-between border border-rose-100">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 uppercase tracking-wider">
              <ArrowDownRight className="w-4 h-4 text-rose-600" />
              <span>Money Out</span>
            </div>
            <span className="text-2xl font-black text-rose-700 mt-2">€39,575</span>
          </div>
        </div>

        {/* Cashflow Graph Mockup */}
        <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Cashflow</h3>
              <p className="text-[11px] text-slate-400">Revenue up, expenses down, net line on top.</p>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-medium text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#5b4a82]" /> Money in
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> Money out
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-teal-500" /> Net
              </span>
            </div>
          </div>

          {/* SVG Cashflow Wave Chart */}
          <div className="h-32 w-full bg-slate-50 rounded-xl p-2 flex items-end relative overflow-hidden border border-slate-100">
            <svg className="w-full h-full" viewBox="0 0 500 120" preserveAspectRatio="none">
              {/* Baseline zero */}
              <line x1="0" y1="70" x2="500" y2="70" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              
              {/* Money out bars/peaks */}
              <path
                d="M 10 70 L 30 85 L 60 75 L 90 95 L 130 80 L 170 100 L 220 78 L 260 92 L 310 82 L 360 98 L 410 75 L 450 88 L 490 70"
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2"
              />

              {/* Net Teal line */}
              <path
                d="M 10 70 L 40 40 L 70 55 L 110 30 L 150 65 L 190 20 L 230 50 L 270 35 L 320 15 L 370 45 L 420 25 L 460 60 L 490 35"
                fill="none"
                stroke="#14b8a6"
                strokeWidth="2.5"
              />

              {/* Money in Indigo line */}
              <path
                d="M 10 70 L 40 30 L 70 45 L 110 20 L 150 50 L 190 10 L 230 40 L 270 25 L 320 8 L 370 35 L 420 18 L 460 48 L 490 25"
                fill="none"
                stroke="#5b4a82"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            </svg>
          </div>
        </div>

        {/* Source breakdown */}
        <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Where It Came From</h3>
          <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
            <span className="font-medium text-slate-700">Direct Bookings (Website)</span>
            <span className="font-bold text-slate-800">€54,230 (63.8%)</span>
          </div>
          <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
            <span className="font-medium text-slate-700">Airbnb (OTA Sync)</span>
            <span className="font-bold text-slate-800">€18,650 (22.0%)</span>
          </div>
          <div className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50">
            <span className="font-medium text-slate-700">Restaurant POS & Room Service</span>
            <span className="font-bold text-slate-800">€12,032 (14.2%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
