'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { CheckInForm } from '@/components/forms/CheckInForm';
import { useIntakeStore } from '@/lib/store';
import { mockPreviousVisits } from '@/lib/mockData';
import { Badge } from '@/components/ui/Badge';
import { Eye, Clock, ArrowRight } from 'lucide-react';

export default function CheckInPage() {
  const router = useRouter();
  const { patientData } = useIntakeStore();
  const [showPreviousVisits, setShowPreviousVisits] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<null | number>(null);

  const handlePullForward = (visitIndex: number) => {
    setSelectedVisit(visitIndex);
    setTimeout(() => router.push('/chat'), 500);
  };

  const handleStartFresh = () => {
    setSelectedVisit(null);
    router.push('/chat');
  };

  const handleFormSubmit = () => {
    if (patientData.patientType === 'followup' && !showPreviousVisits) {
      setShowPreviousVisits(true);
    } else {
      router.push('/chat');
    }
  };

  return (
    <>
      <Header title="Patient Check-In" showProgress currentStep={1} totalSteps={4} />

      <main className="min-h-screen bg-slate-50">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid lg:grid-cols-[1fr_480px] gap-12 items-start">

            {/* Left: context panel */}
            <div className="hidden lg:block space-y-8 pt-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-3 tracking-tight">
                  Welcome to IntakeAI
                </h1>
                <p className="text-slate-500 leading-relaxed">
                  Tell us a little about yourself before your visit. Our AI will guide you through the rest.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    icon: Clock,
                    title: 'Takes less than 60 seconds',
                    desc: 'Just your name, date of birth, and appointment type.',
                  },
                  {
                    icon: Eye,
                    title: 'Powered by clinical AI',
                    desc: 'Our assistant asks the right questions so your doctor is prepared.',
                  },
                  {
                    icon: ArrowRight,
                    title: 'Notes delivered to EMR',
                    desc: 'Chief Complaint and HPI auto-generated and ready before you walk in.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{item.title}</p>
                      <p className="text-slate-500 text-sm mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 bg-emerald-50 border border-emerald-200/80 rounded-2xl flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0 animate-pulse" />
                <p className="text-sm text-emerald-800 font-medium">
                  Your information is encrypted and used only for your visit today.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="animate-fade-in-up">
              {!showPreviousVisits ? (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                  <div className="px-8 pt-8 pb-6 border-b border-slate-100 bg-gradient-to-br from-blue-50/60 to-slate-50">
                    <h2 className="text-xl font-bold text-slate-900">Patient Information</h2>
                    <p className="text-sm text-slate-500 mt-1">Please fill in your details to begin.</p>
                  </div>
                  <div className="p-8">
                    <CheckInForm onSubmit={handleFormSubmit} />
                  </div>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in-up">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                    <div className="px-6 pt-6 pb-5 border-b border-slate-100">
                      <h2 className="text-xl font-bold text-slate-900">Previous Visit Records</h2>
                      <p className="text-sm text-slate-500 mt-1">
                        We found{' '}
                        <span className="font-semibold text-primary">{mockPreviousVisits.length}</span> previous
                        visit{mockPreviousVisits.length !== 1 ? 's' : ''}. Pull forward to save time.
                      </p>
                    </div>

                    <div className="p-6 space-y-4">
                      {mockPreviousVisits.map((visit, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xl border p-5 transition-all cursor-pointer hover:shadow-md hover:-translate-y-0.5 ${
                            selectedVisit === idx
                              ? 'border-primary ring-2 ring-blue-100'
                              : 'border-slate-200'
                          }`}
                          onClick={() => handlePullForward(idx)}
                        >
                          <div className="flex items-start justify-between mb-3">
                            <Badge variant="primary">{visit.date}</Badge>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                Chief Complaint
                              </p>
                              <p className="text-sm font-medium text-slate-800 border-l-2 border-primary pl-3">
                                {visit.chiefComplaint}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                                HPI
                              </p>
                              <p className="text-sm text-slate-600 border-l-2 border-slate-200 pl-3 line-clamp-2">
                                {visit.hpi}
                              </p>
                            </div>
                          </div>
                          <button
                            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                            onClick={(e) => { e.stopPropagation(); handlePullForward(idx); }}
                          >
                            Use this visit <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                      <button
                        className="w-full py-3 rounded-xl border-2 border-dashed border-slate-200 text-sm font-semibold text-slate-600 hover:border-slate-300 hover:bg-slate-50 transition-all"
                        onClick={handleStartFresh}
                      >
                        Start Fresh Intake Instead
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
