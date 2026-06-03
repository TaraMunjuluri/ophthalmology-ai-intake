import React from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';

const STEPS = [
  { label: 'Check In' },
  { label: 'AI Interview' },
  { label: 'Review' },
  { label: 'Export' },
];

interface HeaderProps {
  title?: string;
  showLogo?: boolean;
  showProgress?: boolean;
  currentStep?: number;
  totalSteps?: number;
}

export const Header: React.FC<HeaderProps> = ({
  showProgress = false,
  currentStep = 1,
}) => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
              <Eye className="w-[18px] h-[18px] text-white" strokeWidth={2.25} />
            </div>
            <span className="text-[15px] font-bold text-slate-900 tracking-tight">Visentia</span>
          </Link>

          {/* Center: nav links (landing) or step progress (workflow) */}
          {!showProgress ? (
            <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
              <a href="#features" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
                How It Works
              </a>
            </nav>
          ) : (
            <div className="flex-1 max-w-lg mx-auto hidden sm:block">
              <div className="flex items-center">
                {STEPS.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 flex-shrink-0 ${
                          i + 1 < currentStep
                            ? 'bg-primary text-white'
                            : i + 1 === currentStep
                            ? 'bg-primary text-white ring-4 ring-blue-100'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {i + 1 < currentStep ? '✓' : i + 1}
                      </div>
                      <span
                        className={`text-xs font-medium whitespace-nowrap ${
                          i + 1 <= currentStep ? 'text-slate-800' : 'text-slate-400'
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                    {i < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-0.5 mx-2 rounded-full transition-all duration-500 min-w-[16px] ${
                          i + 1 < currentStep ? 'bg-primary' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Right */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {showProgress ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200/80 rounded-full">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-emerald-700">Encrypted</span>
              </div>
            ) : (
              <Link
                href="/checkin"
                className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark active:scale-[0.97] transition-all shadow-sm"
              >
                Start Demo
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
