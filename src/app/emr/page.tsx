'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { useIntakeStore } from '@/lib/store';
import { copyToClipboard, calculateAge } from '@/lib/utils';
import {
  CheckCircle,
  Copy,
  Download,
  ArrowLeft,
  Plus,
  Code2,
  FileJson,
  Bot,
  Zap,
  ExternalLink,
} from 'lucide-react';

type Tab = 'fhir' | 'json' | 'agent';

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'fhir',  label: 'FHIR',           icon: Code2 },
  { id: 'json',  label: 'JSON Export',    icon: FileJson },
  { id: 'agent', label: 'Agent Workflow', icon: Bot },
];

function CodeLine({ children, indent = 0 }: { children: React.ReactNode; indent?: number }) {
  return (
    <div style={{ paddingLeft: indent * 16 }} className="leading-6 font-mono text-sm">
      {children}
    </div>
  );
}

function FhirPanel({ cc, hpi }: { cc: string; hpi: string }) {
  return (
    <div className="bg-slate-900 rounded-xl p-6 overflow-x-auto border border-slate-700">
      <CodeLine>
        <span className="token-key">{'"resourceType"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{'"Encounter"'}</span>
        <span className="text-slate-400">,</span>
      </CodeLine>
      <CodeLine>
        <span className="token-key">{'"status"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{'"finished"'}</span>
        <span className="text-slate-400">,</span>
      </CodeLine>
      <CodeLine>
        <span className="token-key">{'"class"'}</span>
        <span className="text-slate-400">: {'{'}</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="token-key">{'"system"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{'"http://terminology.hl7.org/CodeSystem/v3-ActCode"'}</span>
        <span className="text-slate-400">,</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="token-key">{'"code"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{'"AMB"'}</span>
      </CodeLine>
      <CodeLine>
        <span className="text-slate-400">{'}'}</span>
        <span className="text-slate-400">,</span>
      </CodeLine>
      <CodeLine>
        <span className="token-key">{'"reasonCode"'}</span>
        <span className="text-slate-400">: {'['}</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="text-slate-400">{'{'}</span>
      </CodeLine>
      <CodeLine indent={2}>
        <span className="token-key">{'"text"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{`"${cc || 'Chief complaint not generated yet'}"`}</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="text-slate-400">{'}'}</span>
      </CodeLine>
      <CodeLine>
        <span className="text-slate-400">{']'}</span>
        <span className="text-slate-400">,</span>
      </CodeLine>
      <CodeLine>
        <span className="token-key">{'"note"'}</span>
        <span className="text-slate-400">: {'['}</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="text-slate-400">{'{'}</span>
      </CodeLine>
      <CodeLine indent={2}>
        <span className="token-key">{'"text"'}</span>
        <span className="text-slate-400">: </span>
        <span className="token-string">{`"${(hpi || '').slice(0, 80)}…"`}</span>
      </CodeLine>
      <CodeLine indent={1}>
        <span className="text-slate-400">{'}'}</span>
      </CodeLine>
      <CodeLine>
        <span className="text-slate-400">{']'}</span>
      </CodeLine>
    </div>
  );
}

export default function EMRPage() {
  const router = useRouter();
  const { patientData, clinicalNote } = useIntakeStore();
  const [activeTab, setActiveTab] = useState<Tab>('fhir');
  const [copied, setCopied] = useState(false);

  const patientAge = calculateAge(patientData.dob);

  const jsonExport = {
    patient: {
      firstName: patientData.firstName,
      lastName: patientData.lastName,
      dob: patientData.dob,
      age: patientAge,
      appointmentType: patientData.appointmentType,
    },
    encounter: {
      timestamp: new Date().toISOString(),
      chiefComplaint: clinicalNote.chiefComplaint,
      hpi: clinicalNote.hpi,
    },
    metadata: {
      source: 'Visentia Intake AI',
      version: '1.0.0',
      fhirFormatted: true,
    },
  };

  const handleCopyJson = async () => {
    if (await copyToClipboard(JSON.stringify(jsonExport, null, 2))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadJson = () => {
    const el = document.createElement('a');
    el.href = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(jsonExport, null, 2))}`;
    el.download = `${patientData.firstName}_${patientData.lastName}_intake.json`;
    document.body.appendChild(el);
    el.click();
    document.body.removeChild(el);
  };

  return (
    <>
      <Header title="EMR Integration" showProgress currentStep={4} totalSteps={4} />

      <main className="min-h-screen bg-slate-50 pb-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Success banner */}
          <div className="flex items-center gap-4 bg-emerald-50 border border-emerald-200/80 rounded-2xl px-6 py-5 mb-8 shadow-sm animate-fade-in-up">
            <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-emerald-600" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-emerald-900">Intake Complete</p>
              <p className="text-sm text-emerald-700">
                Clinical documentation for{' '}
                <span className="font-semibold">
                  {patientData.firstName} {patientData.lastName}
                </span>{' '}
                is ready for export.
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 border border-emerald-200/80 rounded-full">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-xs font-semibold text-emerald-700">FHIR Ready</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_340px] gap-8 items-start">

            {/* Left: tabs */}
            <div>
              {/* Tab bar */}
              <div className="flex bg-white border border-slate-200 rounded-xl p-1 mb-6 shadow-sm">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" strokeWidth={2} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* FHIR tab */}
              {activeTab === 'fhir' && (
                <div className="space-y-4 animate-fade-in-up">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-slate-900">FHIR R4 Encounter Resource</h3>
                        <p className="text-sm text-slate-500 mt-1">
                          FHIR-formatted structure for EHR integration.
                        </p>
                      </div>
                      <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200/80 px-2.5 py-1 rounded-full font-semibold">
                        R4
                      </span>
                    </div>
                    <FhirPanel cc={clinicalNote.chiefComplaint} hpi={clinicalNote.hpi} />
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <h4 className="font-semibold text-slate-900 mb-3">API Endpoint</h4>
                    <div className="bg-slate-900 rounded-xl p-4 font-mono text-sm overflow-x-auto border border-slate-700">
                      <div className="text-emerald-400 leading-7">
                        <span className="text-blue-400">POST </span>
                        /api/ehr/encounter
                        <br />
                        <span className="token-key">Authorization</span>
                        <span className="text-slate-400">: Bearer </span>
                        <span className="token-string">{'<YOUR_API_KEY>'}</span>
                        <br />
                        <span className="token-key">Content-Type</span>
                        <span className="text-slate-400">: application/fhir+json</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* JSON tab */}
              {activeTab === 'json' && (
                <div className="space-y-4 animate-fade-in-up">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-slate-900">Structured JSON Export</h3>
                        <p className="text-sm text-slate-500 mt-1">
                          System-agnostic format for manual or automated import.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleCopyJson}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                            copied
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Copy className="w-3.5 h-3.5" />
                          {copied ? 'Copied!' : 'Copy'}
                        </button>
                        <button
                          onClick={handleDownloadJson}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary text-white hover:bg-primary-dark transition-all"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download
                        </button>
                      </div>
                    </div>
                    <div className="bg-slate-900 rounded-xl p-5 overflow-auto max-h-80 border border-slate-700">
                      <pre className="font-mono text-sm text-emerald-300 leading-relaxed">
                        {JSON.stringify(jsonExport, null, 2)}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {/* Agent Workflow tab */}
              {activeTab === 'agent' && (
                <div className="space-y-4 animate-fade-in-up">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-5">
                      <div>
                        <h3 className="font-bold text-slate-900">AI Agent Workflow</h3>
                        <p className="text-sm text-slate-500 mt-1">
                          Autonomous agent fills EMR fields using computer vision and browser automation.
                        </p>
                      </div>
                      <span className="text-xs bg-violet-50 text-violet-700 border border-violet-200/80 px-2.5 py-1 rounded-full font-semibold">
                        Beta
                      </span>
                    </div>

                    <div className="space-y-3">
                      {[
                        { n: 1, label: 'Launch EMR in controlled browser', status: 'complete' },
                        { n: 2, label: 'Navigate to patient record', status: 'complete' },
                        { n: 3, label: 'Locate clinical note entry section', status: 'active' },
                        { n: 4, label: 'Auto-fill Chief Complaint field', status: 'pending' },
                        { n: 5, label: 'Auto-fill HPI field', status: 'pending' },
                        { n: 6, label: 'Verify data and submit encounter', status: 'pending' },
                      ].map((step) => (
                        <div key={step.n} className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                          step.status === 'active'
                            ? 'bg-blue-50 border-blue-200'
                            : step.status === 'complete'
                            ? 'bg-emerald-50 border-emerald-200/70'
                            : 'bg-slate-50 border-slate-200'
                        }`}>
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                            step.status === 'complete'
                              ? 'bg-emerald-500 text-white'
                              : step.status === 'active'
                              ? 'bg-primary text-white ring-4 ring-blue-100'
                              : 'bg-slate-200 text-slate-500'
                          }`}>
                            {step.status === 'complete' ? '✓' : step.n}
                          </div>
                          <span className={`text-sm font-medium ${
                            step.status === 'pending' ? 'text-slate-400' : 'text-slate-800'
                          }`}>
                            {step.label}
                          </span>
                          {step.status === 'active' && (
                            <div className="ml-auto flex gap-1">
                              <span className="typing-dot" />
                              <span className="typing-dot" />
                              <span className="typing-dot" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-slate-400 mt-4">
                      Conceptual feature — implementation requires custom development for your EMR system.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right: clinical summary sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden sticky top-24">
                <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/60">
                  <p className="text-sm font-bold text-slate-900">Clinical Summary</p>
                </div>
                <div className="p-5 space-y-5">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Chief Complaint
                    </p>
                    <p className="text-sm font-medium text-slate-900 leading-relaxed border-l-2 border-primary pl-3">
                      {clinicalNote.chiefComplaint || '—'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      History of Present Illness
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed border-l-2 border-teal-400 pl-3 whitespace-pre-wrap line-clamp-6">
                      {clinicalNote.hpi || '—'}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">Patient</span>
                      <span className="font-medium text-slate-800">
                        {patientData.firstName} {patientData.lastName}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">DOB</span>
                      <span className="font-medium text-slate-800">{patientData.dob || '—'}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-500">Visit Type</span>
                      <span className="font-medium text-slate-800">{patientData.appointmentType || '—'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between mt-10 pt-8 border-t border-slate-200">
            <button
              onClick={() => router.push('/review')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 rounded-xl text-sm font-semibold border border-slate-200 hover:bg-slate-50 active:scale-[0.98] transition-all shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Review
            </button>
            <div className="flex gap-3">
              <button
                onClick={() => router.push('/checkin')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 rounded-xl text-sm font-semibold border border-slate-200 hover:bg-slate-50 active:scale-[0.98] transition-all shadow-sm"
              >
                <Plus className="w-4 h-4" />
                New Intake
              </button>
              <button
                onClick={() => router.push('/physician-dashboard')}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark active:scale-[0.98] transition-all shadow-md hover:shadow-lg"
              >
                <ExternalLink className="w-4 h-4" />
                Send to EMR
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
