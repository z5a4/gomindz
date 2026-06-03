import React from 'react';
import { Note } from '@/lib/db';
import TaskCard from '@/components/TaskCard';

interface RowViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function RowView({ notes, onEdit, onDelete }: RowViewProps) {
  if (notes.length === 0) {
    return (
      <div className="w-full h-40 flex items-center justify-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
        No tasks found. Create a new task to get started!
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {notes.map(note => (
        <div key={note.id} className="w-full">
          <TaskCard 
            note={note} 
            onDelete={() => onDelete(note.id)} 
            onEdit={() => onEdit(note)} 
          />
        </div>
      ))}
    </div>
  );
}
