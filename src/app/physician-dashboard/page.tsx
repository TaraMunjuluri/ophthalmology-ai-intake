'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useIntakeStore } from '@/lib/store';
import { calculateAge } from '@/lib/utils';
import { mockPreviousVisits } from '@/lib/mockData';
import {
  CheckCircle,
  ChevronRight,
  User,
  FileText,
  Clock,
  Pill,
  FlaskConical,
  AlertCircle,
  ArrowLeft,
  Printer,
  PenSquare,
  Activity,
  Eye,
} from 'lucide-react';

type ChartTab = 'demographics' | 'chief-complaint' | 'hpi' | 'previous-visits';

const CHART_TABS: { id: ChartTab; label: string }[] = [
  { id: 'demographics',    label: 'Demographics' },
  { id: 'chief-complaint', label: 'Chief Complaint' },
  { id: 'hpi',             label: 'HPI' },
  { id: 'previous-visits', label: 'Previous Visits' },
];

const SIDEBAR_NAV = [
  { icon: FileText,    label: 'Chart Summary',  active: true },
  { icon: Activity,    label: 'Vitals',         active: false },
  { icon: Pill,        label: 'Medications',    active: false },
  { icon: FlaskConical,label: 'Lab Results',    active: false },
  { icon: Eye,         label: 'Imaging',        active: false },
  { icon: Clock,       label: 'Visit History',  active: false },
  { icon: AlertCircle, label: 'Allergies',      active: false },
];

function ImportedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 border border-teal-200 rounded-full text-xs font-semibold text-teal-700">
      <CheckCircle className="w-3 h-3" strokeWidth={2.5} />
      Imported from Visentia Intake AI
    </span>
  );
}

export default function PhysicianDashboard() {
  const router = useRouter();
  const { patientData, clinicalNote } = useIntakeStore();
  const [activeTab, setActiveTab] = useState<ChartTab>('chief-complaint');

  // Use store data if available, fall back to demo data
  const firstName  = patientData.firstName  || 'John';
  const lastName   = patientData.lastName   || 'Smith';
  const dob        = patientData.dob        || '1965-04-12';
  const visitType  = patientData.appointmentType || 'Comprehensive Eye Exam';
  const cc         = clinicalNote.chiefComplaint || 'Blurred vision in right eye';
  const hpi        = clinicalNote.hpi            ||
    'Patient presents with blurred vision in the right eye for approximately 3 weeks. Onset was gradual, with progressive worsening over time. Patient reports associated floaters but denies flashing lights, pain, or discharge. Past medical history is significant for Type 2 diabetes mellitus, managed with metformin. No prior ocular surgeries or injections. Visual acuity has been declining and patient reports difficulty reading. Denies trauma. No known drug allergies.';

  const age = dob ? calculateAge(dob) : 58;

  // Deterministic mock MRN from name
  const mrn = 'MRN-' + String(
    (firstName.charCodeAt(0) + lastName.charCodeAt(0)) * 317 + 10000
  ).slice(-6);

  const now     = new Date();
  const visitDt = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const visitTm = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const importTs = `${visitDt} at ${visitTm}`;

  return (
    <div className="min-h-screen bg-[#eef1f5] flex flex-col">

      {/* ── EMR top bar ── */}
      <header className="bg-[#1a3354] text-white flex-shrink-0">
        <div className="flex items-center justify-between px-5 py-2.5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-white/20 flex items-center justify-center">
                <span className="text-xs font-black text-white">Rx</span>
              </div>
              <span className="font-bold text-sm tracking-tight text-white">ChartFlow EMR</span>
            </div>
            <span className="text-white/30 text-xs">|</span>
            <span className="text-white/60 text-xs">v12.4.1</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-white/70">
            <span>Provider: Dr. R. Doshi, MD</span>
            <span className="text-white/30">|</span>
            <span>Location: Main Clinic</span>
            <span className="text-white/30">|</span>
            <span>{visitDt}</span>
          </div>
        </div>

        {/* Patient banner */}
        <div className="bg-[#1e3f6e] border-t border-white/10 px-5 py-2.5 flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <User className="w-4 h-4 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="font-bold text-white text-sm leading-tight">
                {lastName}, {firstName}
              </p>
              <p className="text-white/60 text-xs">{mrn}</p>
            </div>
          </div>

          {[
            { label: 'DOB', value: dob || '—' },
            { label: 'Age', value: `${age} yrs` },
            { label: 'Sex', value: '—' },
            { label: 'Visit Type', value: visitType },
            { label: 'Date', value: visitDt },
          ].map((item) => (
            <div key={item.label} className="text-xs">
              <p className="text-white/50 uppercase tracking-wider text-[10px]">{item.label}</p>
              <p className="text-white font-medium">{item.value}</p>
            </div>
          ))}

          {/* Visentia import indicator */}
          <div className="ml-auto flex items-center gap-2 px-3 py-1.5 bg-teal-500/20 border border-teal-400/40 rounded-lg">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-xs font-semibold text-teal-300">Visentia AI Import Ready</span>
          </div>
        </div>
      </header>

      {/* ── Body ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar */}
        <aside className="w-52 bg-white border-r border-slate-200 flex-shrink-0 flex flex-col">
          <div className="px-3 py-3 border-b border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Patient Chart</p>
          </div>
          <nav className="flex-1 py-2">
            {SIDEBAR_NAV.map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors ${
                  item.active
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" strokeWidth={item.active ? 2 : 1.75} />
                {item.label}
              </button>
            ))}
          </nav>

          {/* Back to Visentia */}
          <div className="p-3 border-t border-slate-100">
            <button
              onClick={() => router.push('/emr')}
              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Visentia
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 max-w-4xl">

            {/* Page header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  Chart Summary — {lastName}, {firstName}
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  Visit on {visitDt} · {visitType}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
                <button className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#1a3354] rounded-lg hover:bg-[#1e3f6e] transition-colors shadow-sm">
                  <PenSquare className="w-3.5 h-3.5" />
                  Sign Note
                </button>
              </div>
            </div>

            {/* Tab bar */}
            <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden mb-5 shadow-sm">
              {CHART_TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3 text-sm font-semibold transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#1a3354] text-white'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ── Demographics tab ── */}
            {activeTab === 'demographics' && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
                    <p className="text-sm font-bold text-slate-700">Patient Demographics</p>
                  </div>
                  <div className="p-5 grid grid-cols-2 gap-x-12 gap-y-4">
                    {[
                      { label: 'Full Name',   value: `${firstName} ${lastName}` },
                      { label: 'MRN',         value: mrn },
                      { label: 'Date of Birth', value: dob || '—' },
                      { label: 'Age',         value: `${age} years` },
                      { label: 'Sex',         value: '—' },
                      { label: 'Visit Type',  value: visitType },
                      { label: 'Provider',    value: 'Dr. R. Doshi, MD' },
                      { label: 'Dept',        value: 'Ophthalmology' },
                      { label: 'Insurance',   value: 'BlueCross PPO' },
                      { label: 'Copay',       value: '$30.00' },
                    ].map((row) => (
                      <div key={row.label}>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                          {row.label}
                        </p>
                        <p className="text-sm font-medium text-slate-900">{row.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
                    <p className="text-sm font-bold text-slate-700">Medical History</p>
                  </div>
                  <div className="p-5 grid grid-cols-2 gap-x-12 gap-y-4">
                    {[
                      { label: 'Active Conditions', value: 'Type 2 Diabetes Mellitus' },
                      { label: 'Medications',       value: 'Metformin 500mg BID' },
                      { label: 'Allergies',         value: 'NKDA' },
                      { label: 'Last HbA1c',        value: '7.2% (3 months ago)' },
                      { label: 'Prior Eye Surg.',   value: 'None' },
                      { label: 'Smoker',            value: 'No' },
                    ].map((row) => (
                      <div key={row.label}>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                          {row.label}
                        </p>
                        <p className="text-sm font-medium text-slate-900">{row.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Chief Complaint tab ── */}
            {activeTab === 'chief-complaint' && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
                    <p className="text-sm font-bold text-slate-700">Chief Complaint</p>
                    <ImportedBadge />
                  </div>
                  <div className="p-6">
                    <p className="text-lg font-semibold text-slate-900 leading-relaxed">{cc}</p>
                  </div>
                </div>

                <div className="bg-teal-50 border border-teal-200/80 rounded-xl p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <div>
                    <p className="text-sm font-semibold text-teal-900">
                      Automatically populated by Visentia Intake AI
                    </p>
                    <p className="text-xs text-teal-700 mt-0.5">
                      Imported {importTs} · Source: AI-assisted patient interview · No manual entry required
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ── HPI tab ── */}
            {activeTab === 'hpi' && (
              <div className="space-y-4 animate-fade-in-up">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
                    <p className="text-sm font-bold text-slate-700">History of Present Illness</p>
                    <ImportedBadge />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-slate-800 leading-7 whitespace-pre-wrap">{hpi}</p>
                  </div>
                </div>

                <div className="bg-teal-50 border border-teal-200/80 rounded-xl p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <div>
                    <p className="text-sm font-semibold text-teal-900">
                      Automatically populated by Visentia Intake AI
                    </p>
                    <p className="text-xs text-teal-700 mt-0.5">
                      Imported {importTs} · Synthesized from AI patient interview · Ready to sign
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ── Previous Visits tab ── */}
            {activeTab === 'previous-visits' && (
              <div className="space-y-3 animate-fade-in-up">
                {mockPreviousVisits.map((visit, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                  >
                    <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/60">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-slate-400" />
                        <p className="text-sm font-bold text-slate-700">
                          Visit — {new Date(visit.date).toLocaleDateString('en-US', {
                            month: 'long', day: 'numeric', year: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">Dr. R. Doshi, MD</span>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                    <div className="p-5 grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          Chief Complaint
                        </p>
                        <p className="text-sm font-medium text-slate-900 border-l-2 border-slate-300 pl-3">
                          {visit.chiefComplaint}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                          HPI
                        </p>
                        <p className="text-sm text-slate-600 border-l-2 border-slate-300 pl-3">
                          {visit.hpi}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Current visit (pending) */}
                <div className="bg-white rounded-xl border-2 border-teal-200 shadow-sm overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-teal-100 flex items-center justify-between bg-teal-50/60">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                      <p className="text-sm font-bold text-teal-800">
                        Visit — {visitDt} · Current Visit
                      </p>
                    </div>
                    <ImportedBadge />
                  </div>
                  <div className="p-5 grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        Chief Complaint
                      </p>
                      <p className="text-sm font-medium text-slate-900 border-l-2 border-teal-400 pl-3">{cc}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        HPI
                      </p>
                      <p className="text-sm text-slate-600 border-l-2 border-teal-400 pl-3 line-clamp-3">{hpi}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
