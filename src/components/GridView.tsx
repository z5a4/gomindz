import React from 'react';
import { Note } from '@/lib/db';
import TaskCard from '@/components/TaskCard';

interface GridViewProps {
  notes: Note[];
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

export default function GridView({ notes, onEdit, onDelete }: GridViewProps) {
  if (notes.length === 0) {
    return (
      <div className="w-full h-40 flex items-center justify-center text-slate-500 bg-slate-50 rounded-2xl border border-slate-200">
        No tasks found. Create a new task to get started!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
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
