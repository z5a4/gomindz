'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import Link from 'next/link';
import ValidatedInput from '@/components/ValidatedInput';
import ValidatedTextarea from '@/components/ValidatedTextarea';
import { Validators } from '@/lib/validation';
import { Project } from '@/lib/db';

export default function EditProject() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [descError, setDescError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const projectId = params.id as string;

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}`);
      if (res.ok) {
        const project: Project = await res.json();
        setName(project.name);
        setDescription(project.description || '');
      } else {
        router.push('/projects');
      }
    } catch (error) {
      console.error('Error fetching project:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || nameError || descError) return;

    setSaving(true);
    try {
      const res = await fetch(`/api/projects/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description }),
      });

      if (res.ok) {
        router.push(`/projects`);
      }
    } catch (error) {
      console.error('Error updating project:', error);
      setSaving(false);
    }
  };

  if (fetching) {
    return <div className="flex h-[calc(100vh-72px)] items-center justify-center text-slate-500">Loading project...</div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)] bg-[#F8FAFC] mt-[132px] md:mt-[72px] ml-0 md:ml-[80px]">
      <div className="mb-8">
        <Link href="/projects" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold mb-4 transition-colors">
          <FiArrowLeft /> Back to Projects
        </Link>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Project</h1>
      </div>

      <div className="bg-white rounded-[24px] border border-slate-200 p-8 shadow-sm">
        <form onSubmit={handleSubmit}>
          <ValidatedInput
            label="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            validate={(v) => Validators.required(v, 'Project Name')}
            onValidationError={setNameError}
            placeholder="e.g. Website Redesign Q3"
            required
          />

          <ValidatedTextarea
            label="Description (Optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            validate={(v) => Validators.maxLength(v, 200, 'Description')}
            onValidationError={setDescError}
            placeholder="What is this project about?"
          />

          <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
            <Link
              href="/projects"
              className="px-6 py-3 rounded-xl text-slate-600 font-bold hover:bg-slate-100 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={!name.trim() || saving || !!nameError || !!descError}
              className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-md"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
