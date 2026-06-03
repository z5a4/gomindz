'use client';

import React from 'react';
import { FiTrash2 } from 'react-icons/fi';

interface DeleteProjectModalProps {
  isOpen: boolean;
  projectName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteProjectModal({ isOpen, projectName, onCancel, onConfirm }: DeleteProjectModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-[24px] shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="p-6 md:p-8">
          <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-6 mx-auto">
            <FiTrash2 size={28} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 text-center mb-2 tracking-tight">Delete Project?</h2>
          <p className="text-slate-500 text-center text-sm mb-8 leading-relaxed">
            Are you completely sure you want to delete <strong>'{projectName}'</strong>? All associated notes and tasks will be permanently removed. This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <button 
              onClick={onCancel}
              className="flex-1 px-4 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="flex-1 px-4 py-3.5 bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-xl transition-colors shadow-sm"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
