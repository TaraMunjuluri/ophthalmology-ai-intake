import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ label, error, icon, className, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      )}
      <div className="relative">
        {icon && <div className="absolute left-4 top-3.5 text-slate-400">{icon}</div>}
        <input
          className={cn(
            'input-field',
            icon ? 'pl-11' : undefined,
            error ? 'border-error/60 focus:ring-error/20 focus:border-error/60' : undefined,
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-error text-xs mt-1.5 font-medium">{error}</p>}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export const Select: React.FC<SelectProps> = ({ label, error, options, className, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      )}
      <select
        className={cn(
          'input-field cursor-pointer',
          error && 'border-error/60 focus:ring-error/20 focus:border-error/60',
          className
        )}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-error text-xs mt-1.5 font-medium">{error}</p>}
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      )}
      <textarea
        className={cn(
          'input-field resize-none',
          error && 'border-error/60 focus:ring-error/20 focus:border-error/60',
          className
        )}
        {...props}
      />
      {error && <p className="text-error text-xs mt-1.5 font-medium">{error}</p>}
    </div>
  );
};
