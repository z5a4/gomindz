import React from 'react';
import { Note } from '@/lib/db';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { MdCheckCircle } from 'react-icons/md';
import { Icons } from '@/components/Icons';

interface ListViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function ListView({ notes, onEdit, onDelete }: ListViewProps) {
  const getStatusColor = (status: string) => {
    if (status === 'To Do') return 'bg-indigo-100 text-indigo-700';
    if (status === 'In Progress') return 'bg-amber-100 text-amber-700';
    return 'bg-emerald-100 text-emerald-700';
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Task</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Progress</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Assignees</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Activity</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {notes.map((note) => {
              let meta: any = {};
              try {
                meta = JSON.parse(note.description || '{}');
              } catch (e) {
                meta = {};
              }

              return (
                <tr key={note.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="font-semibold text-slate-900">{note.title}</div>
                      {meta.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badge.bg} ${meta.badge.text}`}>
                          {meta.badge.label}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(note.status)}`}>
                      {note.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-slate-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${note.status === 'Completed' ? 'bg-emerald-500' : note.status === 'In Progress' ? 'bg-amber-500' : 'bg-indigo-500'}`} 
                          style={{ width: note.status === 'Completed' ? '100%' : meta.progress || '0%' }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">{meta.progress || '0%'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex -space-x-2">
                      {meta.avatars?.slice(0, 3).map((avatar: string, i: number) => (
                        <div key={i} className="w-7 h-7 rounded-full border-2 border-white overflow-hidden bg-slate-100 z-10">
                          <img src={avatar} alt="User" className="w-full h-full object-cover" />
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="flex items-center gap-1">
                        <Icons.Vector14 className="w-4 h-4" />
                        <span className="text-xs font-bold">{meta.comments || 0}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MdCheckCircle className="w-4 h-4" />
                        <span className="text-xs font-bold">{meta.checks || 0}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => onEdit(note)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
                        title="Edit Task"
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(note.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        title="Delete Task"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            
            {notes.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                  No tasks found. Create a new task to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
