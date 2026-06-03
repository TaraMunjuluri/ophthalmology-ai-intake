'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useIntakeStore } from '@/lib/store';
import { Input, Select } from '@/components/ui/Input';
import { appointmentTypes } from '@/lib/mockData';
import { ArrowRight } from 'lucide-react';

interface CheckInFormProps {
  onSubmit?: () => void;
}

export const CheckInForm: React.FC<CheckInFormProps> = ({ onSubmit }) => {
  const router = useRouter();
  const { patientData, setPatientData } = useIntakeStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!patientData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!patientData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!patientData.dob) newErrors.dob = 'Date of birth is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (onSubmit) {
      onSubmit();
    } else {
      router.push('/chat');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="First Name"
          type="text"
          value={patientData.firstName}
          onChange={(e) => {
            setPatientData({ firstName: e.target.value });
            setErrors({ ...errors, firstName: '' });
          }}
          error={errors.firstName}
          placeholder="e.g. Sarah"
        />
        <Input
          label="Last Name"
          type="text"
          value={patientData.lastName}
          onChange={(e) => {
            setPatientData({ lastName: e.target.value });
            setErrors({ ...errors, lastName: '' });
          }}
          error={errors.lastName}
          placeholder="e.g. Johnson"
        />
      </div>

      <Input
        label="Date of Birth"
        type="date"
        value={patientData.dob}
        onChange={(e) => {
          setPatientData({ dob: e.target.value });
          setErrors({ ...errors, dob: '' });
        }}
        error={errors.dob}
      />

      <div className="space-y-3">
        <label className="block text-sm font-semibold text-slate-700">
          Are you a new or returning patient?
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(['new', 'followup'] as const).map((type) => {
            const selected = patientData.patientType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setPatientData({ patientType: type })}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 cursor-pointer transition-all text-left ${
                  selected
                    ? 'border-primary bg-blue-50 text-primary'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    selected ? 'border-primary' : 'border-slate-300'
                  }`}
                >
                  {selected && <div className="w-2 h-2 rounded-full bg-primary" />}
                </div>
                <span className="text-sm font-semibold">
                  {type === 'new' ? 'New Patient' : 'Returning Patient'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Select
        label="Appointment Type"
        value={patientData.appointmentType}
        onChange={(e) => setPatientData({ appointmentType: e.target.value })}
        options={appointmentTypes.map((type) => ({ value: type, label: type }))}
      />

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-xl font-semibold shadow-md hover:bg-primary-dark hover:shadow-lg active:scale-[0.98] transition-all mt-2"
      >
        Continue to AI Intake
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
};
