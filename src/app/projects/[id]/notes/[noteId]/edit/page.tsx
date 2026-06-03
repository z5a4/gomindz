'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import ValidatedInput from '@/components/ValidatedInput';
import ValidatedTextarea from '@/components/ValidatedTextarea';
import { Validators } from '@/lib/validation';
import { Note } from '@/lib/db';

const BADGE_COLORS = [
  { value: 'bg-indigo-100 text-indigo-700', label: 'Indigo' },
  { value: 'bg-orange-100 text-orange-700', label: 'Orange' },
  { value: 'bg-green-100 text-green-700', label: 'Green' },
  { value: 'bg-red-100 text-red-700', label: 'Red' },
  { value: 'bg-yellow-100 text-yellow-700', label: 'Yellow' },
];

export default function EditNotePage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [progress, setProgress] = useState('0');
  const [badgeText, setBadgeText] = useState('Design');
  const [badgeColor, setBadgeColor] = useState('bg-indigo-100 text-indigo-700');
  const [status, setStatus] = useState<'To Do' | 'In Progress' | 'Completed'>('To Do');
  
  const [titleError, setTitleError] = useState<string | null>(null);
  const [descError, setDescError] = useState<string | null>(null);
  const [badgeError, setBadgeError] = useState<string | null>(null);
  const [progressError, setProgressError] = useState<string | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;
  const noteId = params.noteId as string;

  useEffect(() => {
    fetchNote();
  }, [noteId]);

  const fetchNote = async () => {
    try {
      const res = await fetch(`/api/notes?projectId=${projectId}`);
      if (res.ok) {
        const notes: Note[] = await res.json();
        const note = notes.find(n => n.id === noteId);
        
        if (note) {
          setTitle(note.title);
          setStatus(note.status as any);
          
          try {
            const data = JSON.parse(note.description || '{}');
            setDescription(data.description || '');
            setProgress(data.progress?.replace('%', '') || '0');
            
            if (data.badge) {
              setBadgeText(data.badge.label || '');
              
              const bg = data.badge.bg || '';
              if (bg.includes('EEF2FF') || bg.includes('indigo')) setBadgeColor('bg-indigo-100 text-indigo-700');
              else if (bg.includes('FFF7ED') || bg.includes('orange')) setBadgeColor('bg-orange-100 text-orange-700');
              else if (bg.includes('F0FDF4') || bg.includes('green')) setBadgeColor('bg-green-100 text-green-700');
              else if (bg.includes('red')) setBadgeColor('bg-red-100 text-red-700');
              else if (bg.includes('yellow')) setBadgeColor('bg-yellow-100 text-yellow-700');
              else setBadgeColor(`${bg.replace('50', '100')} ${data.badge.text}`);
            }
          } catch (e) {
            setDescription(note.description || '');
          }
        } else {
          router.push(`/projects/${projectId}`);
        }
      }
    } catch (error) {
      console.error('Error fetching note:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || titleError || descError || badgeError || progressError) return;
    
    setSaving(true);

    const meta = {
      description,
      progress: `${progress}%`,
      badge: { label: badgeText, bg: badgeColor.split(' ')[0].replace('100', '50'), text: badgeColor.split(' ')[1] },
    };

    try {
      const res = await fetch(`/api/notes/${noteId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description: JSON.stringify(meta),
          status
        })
      });

      if (res.ok) {
        router.push(`/projects/${projectId}`);
      }
    } catch (error) {
      console.error('Error updating note:', error);
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex h-[calc(100vh-72px)] items-center justify-center text-slate-500">Loading task details...</div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)] bg-[#F8FAFC] mt-[132px] md:mt-[72px] ml-0 md:ml-[80px]">
      <div className="mb-8">
        <Link href={`/projects/${projectId}`} className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold mb-4 transition-colors">
          <FiArrowLeft /> Back to Board
        </Link>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Task</h1>
        <p className="text-slate-500 font-medium mt-1">Update the details of your task</p>
      </div>

      <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden">
        <form onSubmit={handleSubmit} className="p-8 md:p-10">
          <ValidatedInput
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            validate={(v) => Validators.required(v, 'Task Title')}
            onValidationError={setTitleError}
            placeholder="e.g. Design Homepage Hero"
            required
          />

          <ValidatedTextarea
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            validate={(v) => Validators.maxLength(v, 500, 'Description')}
            onValidationError={setDescError}
            placeholder="Details about this task..."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <ValidatedInput
                label="Badge Text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                validate={(v) => Validators.maxLength(v, 20, 'Badge Text')}
                onValidationError={setBadgeError}
                placeholder="e.g. Design"
                className="mb-3"
              />
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Badge Color</label>
              <div className="flex gap-2">
                {BADGE_COLORS.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setBadgeColor(color.value)}
                    className={`w-8 h-8 rounded-full ${color.value} border-2 ${badgeColor === color.value ? 'border-indigo-600' : 'border-transparent'}`}
                    title={color.label}
                  />
                ))}
              </div>
            </div>

            <ValidatedInput
              label="Progress (%)"
              type="number"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(e.target.value)}
              validate={Validators.percentage}
              onValidationError={setProgressError}
              placeholder="0"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all text-slate-800 font-medium text-[15px]"
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-slate-100">
            <Link
              href={`/projects/${projectId}`}
              className="px-8 py-3.5 rounded-xl text-slate-600 font-bold hover:bg-slate-100 transition-colors text-[15px]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={!title.trim() || saving || !!titleError || !!descError || !!badgeError || !!progressError}
              className="px-10 py-3.5 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-md text-[15px]"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
