'use client';

import React, { useState, useEffect } from 'react';
import { Note } from '@/lib/db';
import { FiX } from 'react-icons/fi';

interface EditNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<Note>) => void;
  note: Note | null;
}

export default function EditNoteModal({ isOpen, onClose, onSave, note }: EditNoteModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [progress, setProgress] = useState('0');
  const [badgeLabel, setBadgeLabel] = useState('');
  const [badgeColor, setBadgeColor] = useState('indigo');
  const [status, setStatus] = useState<'To Do' | 'In Progress' | 'Completed'>('To Do');
  const [metaData, setMetaData] = useState<any>({});

  useEffect(() => {
    if (note && isOpen) {
      setTitle(note.title);
      setStatus(note.status);
      
      let parsed = {};
      try {
        parsed = JSON.parse(note.description || '{}');
      } catch (e) {
        parsed = { description: note.description };
      }
      
      setMetaData(parsed);
      setDescription((parsed as any).description || '');
      
      let pValue = (parsed as any).progress || '0%';
      setProgress(pValue.replace('%', ''));
      
      const b = (parsed as any).badge;
      if (b) {
        setBadgeLabel(b.label || '');
        if (b.bg?.includes('indigo') || b.bg?.includes('EEF2FF')) setBadgeColor('indigo');
        else if (b.bg?.includes('orange') || b.bg?.includes('FFF7ED')) setBadgeColor('orange');
        else if (b.bg?.includes('red')) setBadgeColor('red');
        else if (b.bg?.includes('yellow')) setBadgeColor('yellow');
        else setBadgeColor('green');
      } else {
        setBadgeLabel('');
      }
    }
  }, [note, isOpen]);

  if (!isOpen || !note) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    const badgeBg = badgeColor === 'indigo' ? 'bg-[#EEF2FF]' : badgeColor === 'orange' ? 'bg-[#FFF7ED]' : badgeColor === 'red' ? 'bg-red-50' : badgeColor === 'yellow' ? 'bg-yellow-50' : 'bg-[#F0FDF4]';
    const badgeText = badgeColor === 'indigo' ? 'text-[#6366F1]' : badgeColor === 'orange' ? 'text-[#F97316]' : badgeColor === 'red' ? 'text-red-600' : badgeColor === 'yellow' ? 'text-yellow-600' : 'text-[#22C55E]';

    const newMeta = {
      ...metaData,
      description,
      progress: `${progress}%`,
      badge: badgeLabel.trim() ? { label: badgeLabel, bg: badgeBg, text: badgeText } : null,
    };

    onSave(note.id, {
      title,
      description: JSON.stringify(newMeta),
      status
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[24px] w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Edit Task</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100">
            <FiX size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Task Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 placeholder-slate-400 font-medium text-[15px]"
              placeholder="e.g. UI/UX Design in the age of AI"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 placeholder-slate-400 min-h-[120px] resize-y font-medium text-[15px]"
              placeholder="Add more details about this task..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 p-5 bg-slate-50/50 rounded-2xl border border-slate-100">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 font-medium text-[14px]"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Progress (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 font-medium text-[14px]"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Badge Label</label>
              <input
                type="text"
                value={badgeLabel}
                onChange={(e) => setBadgeLabel(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 placeholder-slate-400 font-medium text-[14px]"
                placeholder="e.g. UI Design"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Badge Color</label>
              <select
                value={badgeColor}
                onChange={(e) => setBadgeColor(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 font-medium text-[14px]"
              >
                <option value="indigo">Purple (Design/General)</option>
                <option value="orange">Orange (Feature/Update)</option>
                <option value="green">Green (Success/Completed)</option>
                <option value="red">Red (Bug/Urgent)</option>
                <option value="yellow">Yellow (Blocked/Warning)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-slate-600 font-semibold hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!title.trim()}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-indigo-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
