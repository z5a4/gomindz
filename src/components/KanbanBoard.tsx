'use client';

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Note } from '@/lib/db';
import TaskCard from '@/components/TaskCard';
import { FiPlus } from 'react-icons/fi';
import { Icons } from '@/components/Icons';
import { useRouter } from 'next/navigation';
import { Project } from '@/lib/db';
import AddNoteModal from '@/components/AddNoteModal';
import EditNoteModal from '@/components/EditNoteModal';
import ListView from '@/components/ListView';
import GridView from '@/components/GridView';
import RowView from '@/components/RowView';

interface KanbanBoardProps {
  projectId: string;
}

const COLUMNS = [
  { id: 'To Do', title: 'To Do', dotColor: 'bg-indigo-600' },
  { id: 'In Progress', title: 'In Progress', dotColor: 'bg-orange-400' },
  { id: 'Completed', title: 'Completed', dotColor: 'bg-emerald-500' }
];

export default function KanbanBoard({ projectId }: KanbanBoardProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list' | 'column' | 'row'>('column');
  const router = useRouter();
  
  // Sort and Filter state
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'progress'>('date');
  const [filterText, setFilterText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    fetchProject();
    fetchNotes();
  }, [projectId]);

  const fetchProject = async () => {
    try {
      const res = await fetch(`/api/projects/${projectId}`);
      if (res.ok) setProject(await res.json());
    } catch (error) {
      console.error('Error fetching project:', error);
    }
  };

  const fetchNotes = async () => {
    try {
      const res = await fetch(`/api/notes?projectId=${projectId}`);
      if (res.ok) {
        const data = await res.json();
        setNotes(data);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const onDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;

    const newNotes = Array.from(notes);
    const draggedNoteIndex = newNotes.findIndex(n => n.id === draggableId);
    if (draggedNoteIndex === -1) return;
    
    const [draggedNote] = newNotes.splice(draggedNoteIndex, 1);
    const newStatus = destination.droppableId as Note['status'];
    draggedNote.status = newStatus;

    // Find the correct insertion index in the global array
    let insertIndex = newNotes.length;
    let count = 0;
    for (let i = 0; i < newNotes.length; i++) {
      if (newNotes[i].status === newStatus) {
        if (count === destination.index) {
          insertIndex = i;
          break;
        }
        count++;
      }
    }
    
    newNotes.splice(insertIndex, 0, draggedNote);
    setNotes(newNotes);

    try {
      await fetch(`/api/notes/${draggableId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (error) {
      console.error('Error updating status:', error);
      fetchNotes();
    }
  };

  const handleEditRoute = (id: string) => {
    router.push(`/projects/${projectId}/notes/${id}/edit`);
  };

  const handleDeleteNote = async (id: string) => {
    try {
      const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setNotes(notes.filter(n => n.id !== id));
      }
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const processedNotes = notes
    .filter(n => n.title.toLowerCase().includes(filterText.toLowerCase()) || n.description?.toLowerCase().includes(filterText.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'progress') {
        let pA = 0, pB = 0;
        try { pA = parseInt(JSON.parse(a.description || '{}').progress || '0'); } catch (e) {}
        try { pB = parseInt(JSON.parse(b.description || '{}').progress || '0'); } catch (e) {}
        return pB - pA;
      }
      return 0; // Default date sort
    });

  if (loading) {
    return <div className="flex h-[calc(100vh-72px)] items-center justify-center text-slate-500">Loading workspace...</div>;
  }

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)] bg-white mt-[132px] md:mt-[72px] ml-0 md:ml-[80px]">

      {/* Project Header Area */}
      <div className="flex flex-col md:flex-row justify-between mb-4 md:mb-8 border-b-0 md:border-b border-slate-100 pb-2 md:pb-6 gap-4 md:gap-6">

        {/* Left Side: Logo + (Title & Tabs) */}
        <div className="flex flex-row items-center md:items-start gap-4">
          {/* Project Logo */}
          <div className="w-[48px] h-[48px] md:w-[68px] md:h-[68px] shrink-0 rounded-full bg-[#EBEFFFA1] flex items-center justify-center">
            <div className="w-[32px] h-[32px] md:w-[46px] md:h-[46px] rounded-full overflow-hidden flex flex-col">
              <div className="w-full h-1/2 bg-[#7682F6]" />
              <div className="w-full h-1/2 bg-[#4B4EE4]" />
            </div>
          </div>

          {/* Title and View Toggles stacked */}
          <div className="flex flex-col gap-2 md:gap-4 mt-1">
            <h1 className="text-[24px] md:text-[32px] font-bold text-[#1E293B] tracking-tight leading-none">{project?.name || 'Loading Project...'}</h1>

            <div className="hidden md:flex mt-1">
              <div className="flex items-center bg-[#F8FAFC] p-1 rounded-full border border-slate-100">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-2 px-5 py-2 text-[13px] font-normal rounded-full transition-colors ${viewMode === 'grid' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#475569] hover:text-slate-900'}`}
                >
                  <Icons.Vector6 className={`w-[15px] h-[15px] ${viewMode === 'grid' ? 'text-[#4F46E5]' : ''}`} /> Grid View
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-2 px-5 py-2 text-[13px] font-normal rounded-full transition-colors ${viewMode === 'list' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#475569] hover:text-slate-900'}`}
                >
                  <Icons.Vector10 className={`w-[15px] h-[15px] ${viewMode === 'list' ? 'text-[#4F46E5]' : ''}`} /> List View
                </button>
                <button 
                  onClick={() => setViewMode('column')}
                  className={`flex items-center gap-2 px-5 py-2 text-[13px] font-normal rounded-full transition-colors ${viewMode === 'column' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#475569] hover:text-slate-900'}`}
                >
                  <Icons.Vector11 className={`w-[15px] h-[15px] ${viewMode === 'column' ? 'text-[#4F46E5]' : ''}`} /> Column View
                </button>
                <button 
                  onClick={() => setViewMode('row')}
                  className={`flex items-center gap-2 px-5 py-2 text-[13px] font-normal rounded-full transition-colors ${viewMode === 'row' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#475569] hover:text-slate-900'}`}
                >
                  <Icons.Vector12 className={`w-[15px] h-[15px] ${viewMode === 'row' ? 'text-[#4F46E5]' : ''}`} /> Row View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-3 mt-1 w-full md:w-auto">
          <div className="flex items-center gap-1 md:gap-3 relative">
            <button 
              onClick={() => setViewMode(viewMode === 'grid' ? 'column' : 'grid')}
              className={`flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-2 hover:text-slate-800 text-[11px] md:text-[12px] font-semibold rounded-lg transition-colors ${viewMode === 'grid' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500'}`}
            >
              <Icons.Vector6 className="w-[12px] h-[12px]" /> Grid View
            </button>
            <div className="relative">
              <button 
                onClick={() => { setIsFilterOpen(!isFilterOpen); setIsSortOpen(false); }}
                className={`flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-2 hover:text-slate-800 text-[11px] md:text-[12px] font-semibold rounded-lg transition-colors ${isFilterOpen || filterText ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500'}`}
              >
                <Icons.Vector7 className="w-[12px] h-[12px]" /> Filter
              </button>
              {isFilterOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 p-4 z-50">
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      placeholder="Search tasks..." 
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="flex flex-col gap-1 border-t border-slate-100 pt-3">
                      <button className="text-left px-3 py-1.5 text-sm rounded-lg hover:bg-slate-50 text-slate-700 font-semibold flex justify-between items-center">
                        By Status <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      </button>
                      <button className="text-left px-3 py-1.5 text-sm rounded-lg hover:bg-slate-50 text-slate-700 font-semibold flex justify-between items-center">
                        By Total Tasks <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full text-[10px]">{notes.length}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="relative">
              <button 
                onClick={() => { setIsSortOpen(!isSortOpen); setIsFilterOpen(false); }}
                className={`flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-2 hover:text-slate-800 text-[11px] md:text-[12px] font-semibold rounded-lg transition-colors ${isSortOpen || sortBy !== 'date' ? 'text-indigo-600 bg-indigo-50' : 'text-slate-500'}`}
              >
                <Icons.Vector8 className="w-[12px] h-[12px]" /> Sort
              </button>
              {isSortOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 z-50">
                  <button onClick={() => { setSortBy('date'); setIsSortOpen(false); }} className={`w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-50 ${sortBy === 'date' ? 'text-indigo-600 font-bold' : 'text-slate-700'}`}>Date Added</button>
                  <button onClick={() => { setSortBy('title'); setIsSortOpen(false); }} className={`w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-50 ${sortBy === 'title' ? 'text-indigo-600 font-bold' : 'text-slate-700'}`}>Title (A-Z)</button>
                  <button onClick={() => { setSortBy('progress'); setIsSortOpen(false); }} className={`w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-slate-50 ${sortBy === 'progress' ? 'text-indigo-600 font-bold' : 'text-slate-700'}`}>Progress</button>
                </div>
              )}
            </div>
          </div>

          <button className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[#4F46E5] text-white rounded-full font-bold text-[14px] shadow-sm hover:bg-indigo-700 transition-all">
            Export Data <Icons.Vector13 className="w-[18px] h-[18px]" />
          </button>
        </div>
      </div>

      {/* Mobile Tabs */}
      <div className="md:hidden flex items-center gap-6 overflow-x-auto hide-scrollbar border-b border-slate-200 mb-6 pb-0 px-1">
        <button className="text-slate-500 font-semibold text-[13px] pb-3 whitespace-nowrap">By Status</button>
        <button className="text-indigo-600 font-semibold text-[13px] pb-3 border-b-2 border-indigo-600 whitespace-nowrap">
          By Total Tasks <span className="bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded-full text-[10px] ml-1">12</span>
        </button>
        <button className="text-slate-500 font-semibold text-[13px] pb-3 whitespace-nowrap">Tasks Done</button>
      </div>

      {/* Views Rendering */}
      {viewMode === 'column' && (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="flex flex-col md:flex-row gap-6 items-start overflow-x-hidden md:overflow-x-auto pb-8 hide-scrollbar snap-none md:snap-x w-full">
            {COLUMNS.map(column => {
              const columnNotes = processedNotes.filter(n => n.status === column.id);
              return (
                <div key={column.id} className="w-full md:min-w-0 md:flex-1 snap-none md:snap-center bg-slate-50 rounded-[24px] border border-slate-100 p-4">
                  {/* ... Column Header ... */}
                  <div className="flex items-center justify-between mb-5 px-1 pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full ${column.dotColor}`} />
                      <h2 className="font-bold text-slate-900 text-lg tracking-tight">{column.title} <span className="text-slate-400 font-semibold ml-1">({columnNotes.length})</span></h2>
                    </div>
                    <button
                      onClick={() => router.push(`/projects/${projectId}/notes/new`)}
                      className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:border-indigo-600 transition-colors bg-white shadow-sm"
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
  
                  <Droppable droppableId={column.id}>
                    {(provided, snapshot) => (
                      <div
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        className={`min-h-[500px] transition-colors duration-200 rounded-xl ${snapshot.isDraggingOver ? 'bg-slate-100/80 ring-2 ring-indigo-200 ring-inset' : 'bg-transparent'
                          }`}
                      >
                        {columnNotes.map((note, index) => (
                          <Draggable key={note.id} draggableId={note.id} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`mb-4 outline-none ${snapshot.isDragging ? 'rotate-2 scale-105 shadow-2xl z-50' : ''} transition-all duration-200`}
                                style={{ ...provided.draggableProps.style }}
                              >
                                <TaskCard note={note} onDelete={() => handleDeleteNote(note.id)} onEdit={() => handleEditRoute(note.id)} />
                              </div>
                            )}
                          </Draggable>
                        ))}
                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </div>
              );
            })}
          </div>
        </DragDropContext>
      )}

      {viewMode === 'grid' && <GridView notes={processedNotes} onEdit={(note) => handleEditRoute(note.id)} onDelete={handleDeleteNote} />}
      {viewMode === 'list' && <ListView notes={processedNotes} onEdit={(note) => handleEditRoute(note.id)} onDelete={handleDeleteNote} />}
      {viewMode === 'row' && <RowView notes={processedNotes} onEdit={(note) => handleEditRoute(note.id)} onDelete={handleDeleteNote} />}
    </div>
  );
}
