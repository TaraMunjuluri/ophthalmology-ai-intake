'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { ChatInterface } from '@/components/chat/ChatInterface';
import { useIntakeStore } from '@/lib/store';

export default function ChatPage() {
  const router = useRouter();
  const { patientData } = useIntakeStore();

  useEffect(() => {
    if (!patientData.firstName || !patientData.lastName) {
      router.push('/checkin');
    }
  }, [patientData, router]);

  const handleChatComplete = async () => {
    setTimeout(() => router.push('/review'), 2000);
  };

  return (
    <>
      <Header title="AI Intake Interview" showProgress currentStep={2} totalSteps={4} />
      <ChatInterface onComplete={handleChatComplete} />
    </>
  );
}
