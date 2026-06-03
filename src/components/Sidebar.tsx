import { FiHome, FiSettings } from 'react-icons/fi';
import { Icons } from '@/components/Icons';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <div className="hidden md:flex w-[80px] h-screen fixed left-0 top-0 border-r border-slate-100 bg-white flex-col items-center py-6 z-50">
      <div className="w-[42px] h-[42px] rounded-[14px] bg-gradient-to-br from-[#CAB3FA] via-[#655DF4] to-[#273BE0] flex items-center justify-center text-white font-extrabold text-[24px] mb-10 leading-none">
        S
      </div>

      <div className="flex flex-col gap-2 flex-1 w-full items-center mt-2">
        <div className="relative group">
          <Link href="/projects" className="text-[#475569] transition-colors w-[46px] h-[46px] rounded-full bg-slate-50 flex items-center justify-center">
            <FiHome className="w-5 h-5" />
          </Link>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Home
          </div>
        </div>

        <div className="relative group">
          <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center bg-transparent">
            <Icons.Vector1 className="w-5 h-5" />
          </button>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Analytics
          </div>
        </div>

        <div className="relative group">
          <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center bg-transparent">
            <Icons.Vector2 className="w-5 h-5" />
          </button>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Messages
          </div>
        </div>

        <div className="relative group">
          <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center bg-transparent">
            <Icons.Vector3 className="w-5 h-5" />
          </button>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Calendar
          </div>
        </div>

        <div className="relative group">
          <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center bg-transparent">
            <Icons.Vector4 className="w-5 h-5" />
          </button>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Activity
          </div>
        </div>

        <div className="relative group">
          <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center bg-transparent relative">
            <Icons.Vector5 className="w-5 h-5" />
          </button>
          <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
            Notifications
          </div>
        </div>
      </div>

      <div className="mb-2 relative group">
        <button className="text-slate-400 hover:text-[#475569] transition-colors w-[46px] h-[46px] rounded-full hover:bg-slate-50 flex items-center justify-center relative bg-transparent">
          <FiSettings className="w-5 h-5" />
        </button>
        <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          Settings
        </div>
      </div>

      <div className="flex flex-col gap-2 items-center mb-4 relative group">
        <Link href="/profile" className="w-10 h-10 rounded-full overflow-hidden shadow-sm cursor-pointer mt-1 border-2 border-transparent hover:border-indigo-100 transition-colors">
          <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Felix" alt="User Avatar" className="w-full h-full object-cover bg-orange-100" />
        </Link>
        <div className="absolute left-[54px] top-1/2 -translate-y-1/2 px-2 py-1 bg-[#1E293B] text-white text-[11px] font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
          Profile
        </div>
      </div>
    </div>
  );
}
