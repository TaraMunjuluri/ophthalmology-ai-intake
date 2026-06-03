'use client';

import React from 'react';
import Link from 'next/link';
import {
  Eye,
  MessageSquare,
  FileText,
  ArrowRight,
  Zap,
  Shield,
  Check,
  Activity,
  Play,
  CheckCircle,
} from 'lucide-react';
import { Header } from '@/components/layout/Header';

const features = [
  {
    icon: MessageSquare,
    title: 'AI Conversation',
    description:
      'Natural language interviews that capture comprehensive ophthalmic history — chief complaint, onset, associated symptoms, and relevant medical history.',
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: FileText,
    title: 'Clinical Documentation',
    description:
      'Automatically generates structured Chief Complaint and HPI notes formatted for immediate EMR entry. Zero manual transcription.',
    iconBg: 'bg-teal-50',
    iconColor: 'text-teal-600',
  },
  {
    icon: Activity,
    title: 'EMR Integration',
    description:
      'Exports structured clinical data in FHIR-formatted JSON. Direct API, file export, or automated agent workflow — designed to connect to your existing EHR.',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
];

const steps = [
  {
    n: 1,
    title: 'Check In',
    desc: 'Patient provides demographics and appointment details in under 60 seconds.',
    active: true,
  },
  {
    n: 2,
    title: 'AI Interview',
    desc: 'Guided natural conversation captures full ophthalmic history.',
    active: false,
  },
  {
    n: 3,
    title: 'Generate HPI',
    desc: 'AI synthesizes Chief Complaint and HPI notes instantly.',
    active: false,
  },
  {
    n: 4,
    title: 'EMR Export',
    desc: 'Clinical notes pushed directly into your EHR system.',
    active: false,
  },
];

const practices = ['Vision Centers', 'Retina Partners', 'Eye Health Group', 'Metro Ophthalmology'];

const stats = [
  { value: '< 5 min', label: 'Patient intake time', sub: 'from check-in to submitted note' },
  { value: '0', label: 'Manual transcription steps', sub: 'physician reviews AI draft directly' },
  { value: '8–10', label: 'Questions per interview', sub: 'clinically focused for ophthalmology' },
];

export default function Home() {
  return (
    <>
      <Header showLogo={false} />
      <main className="min-h-screen">

        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-slate-50">
          {/* Ambient blobs */}
          <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-teal-100/40 rounded-full blur-3xl" />

          <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
            <div className="grid lg:grid-cols-2 gap-14 items-center">

              {/* Left */}
              <div className="space-y-8 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200/80 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse flex-shrink-0" />
                  <span className="text-sm font-semibold text-blue-700">AI-Native Ophthalmology Platform</span>
                </div>

                <h1 className="text-[3.25rem] lg:text-[4rem] font-bold text-slate-900 leading-[1.06] tracking-tight">
                  Transform Patient Intake Into{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                    Clinical Documentation
                  </span>
                </h1>

                <p className="text-xl text-slate-500 leading-relaxed max-w-lg">
                  AI-powered patient interviews that automatically generate Chief Complaint and History of
                  Present Illness notes ready for EMR workflows.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/checkin"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-xl font-semibold shadow-md hover:bg-primary-dark hover:shadow-lg active:scale-[0.98] transition-all"
                  >
                    Start Intake
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-white text-slate-800 rounded-xl font-semibold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] transition-all shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Play className="w-3.5 h-3.5 text-white ml-0.5" fill="white" strokeWidth={0} />
                    </div>
                    Watch Demo
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  {[
                    { icon: Zap, label: 'Under 5 min intake' },
                    { icon: Check, label: 'Physician reviews every note' },
                    { icon: Shield, label: 'No data stored after visit' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-500">
                      <item.icon className="w-4 h-4 text-teal-500 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — product mockup */}
              <div className="relative animate-fade-in lg:pl-6">
                <div className="absolute -inset-6 bg-gradient-to-r from-blue-500/8 to-teal-500/8 rounded-3xl blur-2xl" />

                <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
                  {/* Browser chrome */}
                  <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <div className="flex-1 bg-white rounded-lg px-3 py-1.5 text-xs text-slate-400 border border-slate-200 flex items-center gap-2 max-w-xs mx-auto">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      app.visentia.ai/intake
                    </div>
                  </div>

                  <div className="p-5 bg-slate-50/60 space-y-4">
                    {/* Chat header row */}
                    <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-slate-200 shadow-sm">
                      <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Eye className="w-4 h-4 text-white" strokeWidth={2} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900">Visentia AI</p>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <p className="text-xs text-slate-500">Active session</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                        Step 2 / 4
                      </span>
                    </div>

                    {/* Chat messages */}
                    <div className="space-y-3">
                      <div className="flex gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                          <span className="text-white text-[10px] font-bold">V</span>
                        </div>
                        <div className="bg-white rounded-2xl rounded-tl-sm px-3.5 py-2.5 border border-slate-200 shadow-sm max-w-[80%]">
                          <p className="text-sm text-slate-700">What brings you in today?</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 justify-end">
                        <div className="bg-primary rounded-2xl rounded-tr-sm px-3.5 py-2.5 shadow-sm max-w-[80%]">
                          <p className="text-sm text-white">
                            I've had blurry vision in my right eye for about 3 weeks...
                          </p>
                        </div>
                        <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 text-xs font-semibold text-slate-600">
                          P
                        </div>
                      </div>

                      <div className="flex gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                          <span className="text-white text-[10px] font-bold">V</span>
                        </div>
                        <div className="bg-white rounded-2xl rounded-tl-sm px-3.5 py-2.5 border border-slate-200 shadow-sm max-w-[80%]">
                          <p className="text-sm text-slate-700">Is the blurriness constant or intermittent?</p>
                        </div>
                      </div>
                    </div>

                    {/* Generated note preview */}
                    <div className="bg-white rounded-xl border border-teal-200/70 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                          <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">
                            AI Generated
                          </span>
                        </div>
                        <span className="text-xs bg-teal-50 text-teal-700 px-2.5 py-1 rounded-full font-semibold border border-teal-200/80">
                          EMR Ready
                        </span>
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">
                            Chief Complaint
                          </p>
                          <p className="text-sm font-semibold text-slate-900">Blurry vision, right eye × 3 weeks</p>
                        </div>
                        <div>
                          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-0.5">
                            HPI Preview
                          </p>
                          <p className="text-sm text-slate-500 line-clamp-2">
                            Patient presents with gradual onset decreased visual acuity in the right eye for
                            approximately 3 weeks, described as…
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature Cards ── */}
        <section id="features" className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-5">
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">Core Capabilities</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">
                Everything you need for modern patient intake
              </h2>
              <p className="text-lg text-slate-500 max-w-2xl mx-auto">
                From check-in to clinical documentation in under 10 minutes.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className="group bg-white rounded-2xl border border-slate-200/80 p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${feat.iconBg} ${feat.iconColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feat.icon className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feat.title}</h3>
                  <p className="text-slate-500 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section id="how-it-works" className="py-24 bg-slate-50">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 mb-5">
                <span className="text-[11px] font-bold text-teal-600 uppercase tracking-wider">How It Works</span>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">
                Four steps to clinical documentation
              </h2>
              <p className="text-lg text-slate-500 max-w-xl mx-auto">
                Streamlined workflow from patient arrival to EMR entry.
              </p>
            </div>

            <div className="relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-[52px] left-[calc(12.5%+20px)] right-[calc(12.5%+20px)] h-px bg-gradient-to-r from-blue-300 via-teal-300 to-blue-300" />

              <div className="grid md:grid-cols-4 gap-6">
                {steps.map((step, i) => (
                  <div key={i} className="group text-center">
                    <div className="relative flex justify-center mb-6">
                      <div
                        className={`w-[104px] h-[104px] rounded-2xl flex flex-col items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-1.5 transition-all duration-300 ${
                          i === 0
                            ? 'bg-primary text-white shadow-md shadow-blue-200'
                            : 'bg-white border border-slate-200'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-1 ${
                            i === 0 ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {step.n}
                        </div>
                      </div>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base mb-2">{step.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Social Proof ── */}
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-8">
              Built for Eye Care Practices
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {practices.map((name, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl hover:border-slate-300 hover:shadow-sm transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <Eye className="w-4 h-4 text-white" strokeWidth={2} />
                  </div>
                  <span className="font-semibold text-slate-700 text-sm">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="py-20 bg-slate-50 border-t border-slate-100">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-sm hover:shadow-md transition-shadow"
                >
                  <p className="text-4xl font-black text-primary mb-2">{stat.value}</p>
                  <p className="font-semibold text-slate-900 mb-1">{stat.label}</p>
                  <p className="text-sm text-slate-500">{stat.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-24">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
              {/* Pattern overlay */}
              <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='7' cy='7' r='1.5'/%3E%3Ccircle cx='27' cy='7' r='1.5'/%3E%3Ccircle cx='47' cy='7' r='1.5'/%3E%3Ccircle cx='7' cy='27' r='1.5'/%3E%3Ccircle cx='27' cy='27' r='1.5'/%3E%3Ccircle cx='47' cy='27' r='1.5'/%3E%3Ccircle cx='7' cy='47' r='1.5'/%3E%3Ccircle cx='27' cy='47' r='1.5'/%3E%3Ccircle cx='47' cy='47' r='1.5'/%3E%3C/g%3E%3C/svg%3E\")",
                }}
              />

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                  <Zap className="w-4 h-4 text-yellow-300" fill="currentColor" />
                  <span className="text-sm font-semibold text-blue-100">Start your free pilot today</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5 tracking-tight">
                  Ready to transform patient intake?
                </h2>

                <p className="text-xl text-blue-200 mb-10 max-w-xl mx-auto leading-relaxed">
                  Built for ophthalmology. Designed to save time for physicians and patients alike.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/checkin"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white text-blue-700 rounded-xl font-bold text-lg hover:bg-blue-50 active:scale-[0.98] transition-all shadow-xl hover:shadow-2xl"
                  >
                    Start Free Demo
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                <p className="text-sm text-blue-300/80 mt-8">
                  No commitment required · Physician reviews every note
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-slate-200 bg-white">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-5 gap-12 mb-12">
              <div className="md:col-span-2">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm">
                    <Eye className="w-[18px] h-[18px] text-white" strokeWidth={2} />
                  </div>
                  <span className="text-base font-bold text-slate-900">Visentia</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                  AI-native patient intake platform built for modern ophthalmology practices.
                </p>
                <div className="flex items-center gap-2 mt-4">
                  <CheckCircle className="w-4 h-4 text-emerald-500" strokeWidth={2} />
                  <span className="text-xs font-semibold text-slate-500">Built for Ophthalmology</span>
                </div>
              </div>

              {[
                { title: 'Product', links: ['Features', 'How It Works'] },
                { title: 'Legal', links: ['Privacy Policy', 'Terms of Use'] },
              ].map((col, i) => (
                <div key={i}>
                  <p className="font-semibold text-slate-900 text-sm mb-4">{col.title}</p>
                  <ul className="space-y-3">
                    {col.links.map((link, j) => (
                      <li key={j}>
                        <span className="text-sm text-slate-400">{link}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-8">
              <p className="text-slate-400 text-sm">© 2024 Visentia Health, Inc. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
