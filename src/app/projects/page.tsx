'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiFolder, FiMoreVertical, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { Project } from '@/lib/db';
import { Icons } from '@/components/Icons';
import { useRouter } from 'next/navigation';
import DeleteProjectModal from '@/components/DeleteProjectModal';

export default function ProjectsDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    if (!projectToDelete) return;

    try {
      const res = await fetch(`/api/projects/${projectToDelete}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects(projects.filter(p => p.id !== projectToDelete));
      }
    } catch (error) {
      console.error('Error deleting project:', error);
    } finally {
      setProjectToDelete(null);
    }
  };

  if (loading) {
    return <div className="flex h-[calc(100vh-72px)] items-center justify-center text-slate-500">Loading projects...</div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)] bg-[#F8FAFC] mt-[132px] md:mt-[72px] ml-0 md:ml-[80px]">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Projects dashboard</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your workspaces and notes</p>
        </div>
        <Link
          href="/projects/new"
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          <FiPlus size={18} /> New project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-100 p-16 text-center shadow-sm">
          <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiFolder size={40} />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No Projects Found</h3>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">Get started by creating your first project to organize your notes and tasks.</p>
          <Link
            href="/projects/new"
            className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors"
          >
            <FiPlus size={18} /> Create Project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project) => (
            <Link
              href={`/projects/${project.id}`}
              key={project.id}
              className="bg-white rounded-[24px] border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-indigo-200 hover:-translate-y-1 transition-all group relative flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <FiFolder size={24} />
                </div>

                <div className="relative">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); router.push(`/projects/${project.id}/edit`); }}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      <FiEdit2 size={16} />
                    </button>
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setProjectToDelete(project.id); }}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">{project.name}</h3>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2 flex-grow">{project.description || 'No description provided.'}</p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-400">Created: {new Date(project.createdAt || Date.now()).toLocaleDateString()}</span>
                <span className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                  View board →
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <DeleteProjectModal
        isOpen={!!projectToDelete}
        projectName={projects.find(p => p.id === projectToDelete)?.name || 'this project'}
        onCancel={() => setProjectToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
