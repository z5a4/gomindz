import React, { useEffect, useState } from 'react';
import { FiSearch, FiChevronRight, FiMenu, FiChevronLeft, FiHome } from 'react-icons/fi';
import { BsGlobe } from 'react-icons/bs';
import { Icons } from '@/components/Icons';
import { usePathname, useParams } from 'next/navigation';
import Link from 'next/link';

export default function TopHeader() {
  const pathname = usePathname();
  const params = useParams();
  const [projectName, setProjectName] = useState('Workspace');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetch(`/api/projects/${params.id}`)
        .then(res => res.json())
        .then(data => { if (data.name) setProjectName(data.name); })
        .catch(() => setProjectName('Workspace'));
    }
  }, [params.id]);

  const isProjectsDash = pathname === '/projects';
  const isNewProject = pathname === '/projects/new';
  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden h-[60px] border-b border-slate-200 bg-white flex items-center justify-between px-4 fixed top-0 w-full z-50">
        <div className="flex items-center gap-2">
          <div className="w-[32px] h-[32px] rounded-[10px] bg-gradient-to-br from-[#CAB3FA] via-[#655DF4] to-[#273BE0] flex items-center justify-center text-white font-extrabold text-[18px] leading-none">
            S
          </div>
          <span className="font-bold text-[18px] text-slate-800 tracking-tight">slothui</span>
        </div>
        <button className="text-slate-500 hover:text-slate-700 transition-colors">
          <FiMenu size={24} />
        </button>
      </div>

      {/* Desktop & Mobile Actions Bar */}
      <div className="h-[72px] border-b border-slate-200 bg-white flex items-center justify-between px-4 md:px-8 md:pl-[104px] fixed top-[60px] md:top-0 w-full z-40">
        {/* Breadcrumb Navigation - Desktop */}
        <div className="hidden md:flex items-center text-[13px] font-normal text-slate-600 gap-3">
          <Link href="/projects" className="text-slate-600 cursor-pointer hover:text-slate-800 transition-colors">
            <FiHome size={17} />
          </Link>
          <FiChevronRight size={17} className="text-slate-300" />
          <Link href="/projects" className="cursor-pointer hover:text-slate-800 transition-colors">Projects</Link>
          
          {!isProjectsDash && (
            <>
              <FiChevronRight size={17} className="text-slate-300" />
              <span className="flex items-center gap-1.5 text-indigo-600 cursor-pointer hover:text-indigo-700 transition-colors">
                <BsGlobe size={17} strokeWidth={0.5} /> 
                {isNewProject ? 'Create Project' : projectName}
              </span>
            </>
          )}
        </div>

        {/* Breadcrumb Navigation - Mobile */}
        <div className="flex md:hidden items-center gap-1.5 text-indigo-600 cursor-pointer hover:text-indigo-700 transition-colors font-semibold text-[14px]">
          <Link href="/projects" className="flex items-center gap-1">
            <FiChevronLeft size={18} />
            {isProjectsDash ? 'Home' : 'Back to Projects'}
          </Link>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3 md:gap-6">
          <div className="relative flex items-center justify-end">
            <div className={`absolute right-full mr-3 overflow-hidden transition-all duration-300 ease-in-out flex items-center bg-slate-50 border ${isSearchOpen ? 'w-48 md:w-64 border-slate-200 px-3 opacity-100' : 'w-0 border-transparent px-0 opacity-0'} rounded-full h-9`}>
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none outline-none text-sm w-full h-full text-slate-700 placeholder-slate-400" 
              />
            </div>
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-slate-400 hover:text-indigo-600 transition-colors flex items-center justify-center relative z-10"
            >
              <FiSearch size={20} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Avatar stack */}
            <div className="flex -space-x-3">
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-emerald-100 z-40">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=J" alt="User" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-rose-100 z-30">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=A" alt="User" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-amber-100 z-20 hidden md:block">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=B" alt="User" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-blue-100 z-10 hidden md:block">
                <img src="https://api.dicebear.com/7.x/notionists/svg?seed=C" alt="User" className="w-full h-full object-cover" />
              </div>
              {/* +3 Badge for Mobile */}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-50 z-20 md:hidden flex items-center justify-center text-indigo-600 text-[11px] font-bold">
                +3
              </div>
            </div>

            <button className="flex items-center gap-1.5 border border-slate-200 text-slate-700 font-semibold text-[12px] md:text-sm px-3 md:px-4 py-1 md:py-1.5 rounded-full hover:bg-slate-50 transition-colors ml-1">
              Invite <span className="text-lg leading-none mb-0.5">+</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
