'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useIntakeStore } from '@/lib/store';
import { generateSystemPrompt } from '@/lib/prompts';
import { Eye, Send, CheckCircle, User, Calendar, Stethoscope, Lock, ChevronRight } from 'lucide-react';

interface ChatInterfaceProps {
  onComplete?: () => void;
}

const PROGRESS_STEPS = [
  { label: 'Check In',     done: true },
  { label: 'AI Interview', done: false, current: true },
  { label: 'Review Note',  done: false },
  { label: 'EMR Export',   done: false },
];

function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in-up">
      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
        <Eye className="w-4 h-4 text-white" strokeWidth={2} />
      </div>
      <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 border border-slate-200 shadow-sm flex items-center gap-1.5">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  );
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onComplete }) => {
  const {
    messages,
    addMessage,
    patientData,
    isLoading,
    setIsLoading,
    setIsChatComplete,
    isChatComplete,
  } = useIntakeStore();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const greeted = useRef(false);

  useEffect(() => {
    if (greeted.current) return;
    greeted.current = true;
    // Always start fresh — clear any leftover messages from a previous session
    useIntakeStore.getState().clearMessages();
    useIntakeStore.getState().addMessage({
      role: 'assistant',
      content: `Hi ${patientData.firstName}! I'm Visentia AI, your intake assistant. I'll gather some information about your eyes and vision before your visit. What brings you in today?`,
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    addMessage({ role: 'user', content: userText });
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
          systemPrompt: generateSystemPrompt(patientData.firstName),
          userMessage: userText,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || data.error || 'Failed to get response');

      const displayMessage = data.message.replace('INTAKE_COMPLETE', '').trim();
      addMessage({
        role: 'assistant',
        content: displayMessage || 'Thank you for the information. Your intake is complete.',
      });

      // Detect completion from explicit marker OR from the model's natural language
      const completionPhrases = ['intake is complete', 'that\'s all i need', 'thank you for the information', 'we have all the information'];
      const looksComplete = data.isComplete || completionPhrases.some(p => displayMessage.toLowerCase().includes(p));

      if (looksComplete) {
        setIsChatComplete(true);
        setTimeout(() => onComplete?.(), 1500);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      addMessage({
        role: 'assistant',
        content: msg.includes('API key')
          ? '⚠️ OpenAI API key is not configured. Add your key to .env.local and restart the server.'
          : "I'm sorry, I encountered an error. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e as unknown as React.FormEvent);
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="flex h-[calc(100vh-64px)] bg-slate-50">

      {/* ── Sidebar ── */}
      <aside className="hidden md:flex w-72 flex-col bg-white border-r border-slate-200 flex-shrink-0">
        {/* Patient card */}
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-sm">
              <User className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-slate-900 truncate text-sm">
                {patientData.firstName} {patientData.lastName}
              </p>
              <p className="text-xs text-slate-500">Patient</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Calendar className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span>DOB: {patientData.dob || 'Not provided'}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Stethoscope className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="truncate">{patientData.appointmentType || 'General visit'}</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="p-5 border-b border-slate-100 flex-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Visit Progress</p>
          <div className="space-y-1">
            {PROGRESS_STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-3 py-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    step.done
                      ? 'bg-emerald-500'
                      : step.current
                      ? 'bg-primary ring-4 ring-blue-100'
                      : 'bg-slate-100'
                  }`}
                >
                  {step.done ? (
                    <CheckCircle className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
                  ) : (
                    <span className={`text-[10px] font-bold ${step.current ? 'text-white' : 'text-slate-400'}`}>
                      {i + 1}
                    </span>
                  )}
                </div>
                <span
                  className={`text-sm ${
                    step.current
                      ? 'font-semibold text-slate-900'
                      : step.done
                      ? 'text-slate-500'
                      : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
                {step.current && (
                  <ChevronRight className="w-3.5 h-3.5 text-primary ml-auto" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Security badge */}
        <div className="p-5">
          <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200/80 rounded-xl">
            <Lock className="w-4 h-4 text-emerald-600 flex-shrink-0" strokeWidth={2} />
            <div>
              <p className="text-xs font-semibold text-emerald-800">Encrypted Session</p>
              <p className="text-[10px] text-emerald-600 mt-0.5">Data cleared after visit</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main chat area ── */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Chat header */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm">
            <Eye className="w-4 h-4 text-white" strokeWidth={2} />
          </div>
          <div>
            <p className="font-semibold text-slate-900 text-sm">Visentia AI</p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs text-slate-500">AI Intake Assistant · Active</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-5">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 animate-fade-in-up ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm mt-0.5">
                    <Eye className="w-4 h-4 text-white" strokeWidth={2} />
                  </div>
                )}

                <div className="max-w-[72%] space-y-1">
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      message.role === 'user'
                        ? 'bg-primary text-white rounded-tr-sm shadow-sm'
                        : 'bg-white text-slate-800 rounded-tl-sm border border-slate-200 shadow-sm'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                  <p
                    className={`text-[10px] px-1 ${
                      message.role === 'user' ? 'text-right text-slate-400' : 'text-slate-400'
                    }`}
                  >
                    {formatTime(message.timestamp)}
                  </p>
                </div>

                {message.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0 text-xs font-bold text-slate-600 mt-0.5">
                    {patientData.firstName?.[0]?.toUpperCase() ?? 'P'}
                  </div>
                )}
              </div>
            ))}

            {isLoading && <TypingIndicator />}

            {isChatComplete && (
              <div className="flex justify-center py-4 animate-fade-in-up">
                <div className="flex items-center gap-2.5 px-5 py-3 bg-emerald-50 border border-emerald-200 rounded-full shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-600" strokeWidth={2} />
                  <span className="text-sm font-semibold text-emerald-700">
                    Intake complete — generating your notes…
                  </span>
                </div>
              </div>
            )}

            {/* Manual continue button — appears after 3+ patient replies */}
            {!isChatComplete && !isLoading && messages.filter(m => m.role === 'user').length >= 3 && (
              <div className="flex justify-center py-2 animate-fade-in-up">
                <button
                  onClick={() => { setIsChatComplete(true); setTimeout(() => onComplete?.(), 500); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark active:scale-[0.98] transition-all shadow-md"
                >
                  <CheckCircle className="w-4 h-4" />
                  Done — Continue to Review
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input area */}
        {!isChatComplete && (
          <div className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4 flex-shrink-0">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSendMessage} className="flex gap-3 items-end">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                    placeholder="Type your response… (Enter to send)"
                    rows={1}
                    className="w-full px-4 py-3 pr-12 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all bg-white text-slate-900 placeholder-slate-400 text-sm resize-none leading-relaxed disabled:opacity-60"
                    style={{ minHeight: '44px', maxHeight: '120px' }}
                    onInput={(e) => {
                      const el = e.currentTarget;
                      el.style.height = 'auto';
                      el.style.height = Math.min(el.scrollHeight, 120) + 'px';
                    }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-11 h-11 bg-primary text-white rounded-xl flex items-center justify-center shadow-sm hover:bg-primary-dark active:scale-[0.95] transition-all disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
                >
                  <Send className="w-4 h-4" strokeWidth={2} />
                </button>
              </form>
              <p className="text-[10px] text-slate-400 text-center mt-2">
                Shift + Enter for new line · Enter to send
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
