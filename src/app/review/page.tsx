'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { ClinicalReview } from '@/components/review/ClinicalReview';
import { useIntakeStore } from '@/lib/store';
import { generateClinicalNotePrompt } from '@/lib/prompts';
import { Eye, Sparkles } from 'lucide-react';

export default function ReviewPage() {
  const router = useRouter();
  const { patientData, messages, clinicalNote, setClinicalNote, isChatComplete } = useIntakeStore();
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    if (isChatComplete && (!clinicalNote.chiefComplaint || !clinicalNote.hpi)) {
      generateNote();
    }
  }, [isChatComplete]);

  useEffect(() => {
    if (!isChatComplete) {
      router.push('/chat');
    }
  }, [isChatComplete, router]);

  const generateNote = async () => {
    if (messages.length === 0) return;
    setIsLoading(true);
    try {
      const conversationText = messages
        .map((msg) => `${msg.role === 'user' ? 'Patient' : 'Assistant'}: ${msg.content}`)
        .join('\n\n');

      const prompt = generateClinicalNotePrompt(
        `${patientData.firstName} ${patientData.lastName}`,
        conversationText
      );

      const response = await fetch('/api/generate-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          patientName: `${patientData.firstName} ${patientData.lastName}`,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate note');
      setClinicalNote({ chiefComplaint: data.chiefComplaint, hpi: data.hpi });
    } catch (error) {
      console.error('Error generating note:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    await generateNote();
    setIsRegenerating(false);
  };

  const handleApprove = () => router.push('/emr');

  if (isLoading) {
    return (
      <>
        <Header title="Review Clinical Note" showProgress currentStep={3} totalSteps={4} />
        <main className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="text-center space-y-6 animate-fade-in-up">
            <div className="relative mx-auto w-20 h-20">
              <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping" />
              <div className="relative w-20 h-20 rounded-full bg-white border border-slate-200 shadow-lg flex items-center justify-center">
                <Eye className="w-8 h-8 text-primary animate-pulse" strokeWidth={1.75} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-teal-500" />
                <p className="text-sm font-bold text-teal-600 uppercase tracking-wider">AI Processing</p>
              </div>
              <p className="text-xl font-bold text-slate-900">Generating clinical documentation…</p>
              <p className="text-slate-500 mt-2 text-sm">
                Synthesizing Chief Complaint and HPI from your conversation
              </p>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title="Review Clinical Note" showProgress currentStep={3} totalSteps={4} />
      <main className="min-h-screen bg-slate-50 py-8 sm:py-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {clinicalNote.chiefComplaint ? (
            <ClinicalReview
              note={clinicalNote}
              onApprove={handleApprove}
              onRegenerate={handleRegenerate}
              isRegenerating={isRegenerating}
            />
          ) : (
            <div className="text-center py-20">
              <p className="text-slate-500">No clinical note available. Please start over.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
