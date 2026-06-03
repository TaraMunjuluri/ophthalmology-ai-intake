'use client';

import React, { useState } from 'react';
import { useIntakeStore, ClinicalNote } from '@/lib/store';
import { copyToClipboard } from '@/lib/utils';
import {
  CheckCircle,
  Edit3,
  Copy,
  RefreshCw,
  ArrowRight,
  User,
  MessageSquare,
  FileText,
  Sparkles,
} from 'lucide-react';

interface ClinicalReviewProps {
  note: ClinicalNote;
  onApprove?: () => void;
  onEdit?: () => void;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export const ClinicalReview: React.FC<ClinicalReviewProps> = ({
  note,
  onApprove,
  onRegenerate,
  isRegenerating = false,
}) => {
  const { messages, patientData, setClinicalNote } = useIntakeStore();
  const [editMode, setEditMode] = useState(false);
  const [editedNote, setEditedNote] = useState(note);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const content = `CHIEF COMPLAINT:\n${editedNote.chiefComplaint}\n\nHISTORY OF PRESENT ILLNESS:\n${editedNote.hpi}`;
    if (await copyToClipboard(content)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveEdits = () => {
    setClinicalNote(editedNote);
    setEditMode(false);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-teal-500" />
            <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">AI Generated</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Clinical Documentation</h2>
          <p className="text-sm text-slate-500 mt-1">
            {patientData.firstName} {patientData.lastName} · Review before approving
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200/80 rounded-xl self-start">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs font-semibold text-amber-700">Pending Physician Review</span>
        </div>
      </div>

      {/* Main 3-column grid */}
      <div className="grid lg:grid-cols-3 gap-5">

        {/* Chief Complaint */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chief Complaint</p>
            </div>
          </div>
          <div className="p-5">
            {editMode ? (
              <textarea
                value={editedNote.chiefComplaint}
                onChange={(e) => setEditedNote({ ...editedNote, chiefComplaint: e.target.value })}
                rows={3}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/60 text-sm resize-none transition-all"
              />
            ) : (
              <p className="text-slate-900 font-medium leading-relaxed">{editedNote.chiefComplaint}</p>
            )}
          </div>
        </div>

        {/* History of Present Illness */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <FileText className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                History of Present Illness
              </p>
            </div>
          </div>
          <div className="p-5">
            {editMode ? (
              <textarea
                value={editedNote.hpi}
                onChange={(e) => setEditedNote({ ...editedNote, hpi: e.target.value })}
                rows={8}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/60 text-sm resize-none transition-all"
              />
            ) : (
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{editedNote.hpi}</p>
            )}
          </div>
        </div>

        {/* Patient Responses */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Patient Responses</p>
              <p className="text-[10px] text-slate-400 mt-0.5">{messages.length} messages</p>
            </div>
          </div>
          <div className="p-4 max-h-72 lg:max-h-none lg:h-[360px] overflow-y-auto space-y-2.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-xl px-3.5 py-2.5 ${
                  msg.role === 'user'
                    ? 'bg-blue-50 border border-blue-100'
                    : 'bg-slate-50 border border-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  {msg.role === 'user' ? (
                    <User className="w-3 h-3 text-blue-500" strokeWidth={2} />
                  ) : (
                    <div className="w-3 h-3 rounded-full bg-primary flex items-center justify-center">
                      <span className="text-[6px] text-white font-bold">V</span>
                    </div>
                  )}
                  <span className={`text-[10px] font-semibold ${msg.role === 'user' ? 'text-blue-600' : 'text-slate-500'}`}>
                    {msg.role === 'user' ? 'Patient' : 'AI Assistant'}
                  </span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{msg.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Edit mode save/cancel row */}
      {editMode && (
        <div className="flex gap-3 animate-slide-down">
          <button
            onClick={handleSaveEdits}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-dark active:scale-[0.98] transition-all shadow-sm"
          >
            <CheckCircle className="w-4 h-4" />
            Save Changes
          </button>
          <button
            onClick={() => { setEditedNote(note); setEditMode(false); }}
            className="px-5 py-2.5 bg-white text-slate-700 rounded-xl text-sm font-semibold border border-slate-200 hover:bg-slate-50 transition-all"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Action bar */}
      {!editMode && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200 animate-fade-in">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setEditMode(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-700 rounded-xl text-sm font-semibold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] transition-all shadow-sm"
            >
              <Edit3 className="w-4 h-4" />
              Edit
            </button>

            <button
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border active:scale-[0.98] transition-all shadow-sm ${
                copied
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <Copy className="w-4 h-4" />
              {copied ? 'Copied!' : 'Copy'}
            </button>

            <button
              onClick={onRegenerate}
              disabled={isRegenerating}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-slate-700 rounded-xl text-sm font-semibold border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin' : ''}`} />
              {isRegenerating ? 'Regenerating…' : 'Regenerate'}
            </button>
          </div>

          <button
            onClick={onApprove}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-dark active:scale-[0.98] transition-all shadow-md hover:shadow-lg"
          >
            <CheckCircle className="w-4 h-4" />
            Approve & Export
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
