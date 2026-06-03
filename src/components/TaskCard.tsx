'use client';

import React from 'react';
import { Note } from '@/lib/db';
import { FiTrash2, FiEdit2 } from 'react-icons/fi';
import { MdCheckCircle } from 'react-icons/md';
import { Icons } from '@/components/Icons';

interface TaskCardProps {
  note: Note;
  onDelete: () => void;
  onEdit: () => void;
}

export default function TaskCard({ note, onDelete, onEdit }: TaskCardProps) {
  let meta: any = {};
  try {
    meta = JSON.parse(note.description || '{}');
  } catch (e) {
    meta = {};
  }

  const getProgressColor = () => {
    if (note.status === 'To Do') return 'bg-[#4F46E5]';
    if (note.status === 'In Progress') return 'bg-[#F59E0B]';
    return 'bg-[#22C55E]';
  };

  const getProgressWidth = () => {
    return meta.progress || '0%';
  };

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.1)] transition-all duration-300 border border-[#E2E8F0] group relative cursor-grab active:cursor-grabbing">
      <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          className="text-slate-300 hover:text-indigo-600 transition-colors"
          title="Edit note"
        >
          <FiEdit2 size={15} />
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="text-slate-300 hover:text-red-500 transition-colors"
          title="Delete note"
        >
          <FiTrash2 size={16} />
        </button>
      </div>

      {meta.badge && (
        <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${meta.badge.bg} ${meta.badge.text}`}>
          {meta.badge.label}
        </span>
      )}
      
      <h3 className="font-bold text-[#0F172A] mt-4 mb-5 text-[16px] leading-snug pr-4 tracking-tight">
        {note.title}
      </h3>

      <div className="mb-5">
        <div className="flex justify-between items-center text-[13px] mb-2">
          <span className="text-[#64748B] font-medium">Progress</span>
          <span className="text-[#0F172A] font-bold">
            {meta.progress || '0%'}
          </span>
        </div>
        <div className="w-full bg-[#E2E8F0] rounded-full h-[6px]">
          <div 
            className={`${getProgressColor()} h-[6px] rounded-full transition-all duration-500`} 
            style={{ width: getProgressWidth() }} 
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-6">
        <div className="flex -space-x-2">
          {meta.avatars?.map((avatar: string, i: number) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-slate-100 shadow-sm z-10">
              <img src={avatar} alt="User" className="w-full h-full object-cover" />
            </div>
          ))}
          {meta.moreAvatars && (
            <div className="w-8 h-8 rounded-full border-2 border-white bg-[#EEF2FF] text-[#6366F1] flex items-center justify-center text-[11px] font-bold z-0">
              {meta.moreAvatars}
            </div>
          )}
        </div>
        <div className="flex items-center gap-4 text-[#94A3B8]">
          <div className="flex items-center gap-1.5">
            <Icons.Vector14 className="w-[18px] h-[18px]" />
            <span className="text-[#0F172A] text-[14px] font-bold">{meta.comments}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MdCheckCircle size={18} />
            <span className="text-[#0F172A] text-[14px] font-bold">{meta.checks}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
