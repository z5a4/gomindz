'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiArrowLeft, FiLogOut, FiMail, FiUser, FiCalendar, FiShield, FiEdit2, FiSave, FiX } from 'react-icons/fi';
import ValidatedInput from '@/components/ValidatedInput';
import { Validators } from '@/lib/validation';

const DEFAULT_PROFILE = {
  name: 'Felix Developer',
  role: 'Senior UI/UX Engineer',
  email: 'felix@slothui.com',
  joined: 'January 2023',
  security: '2FA Enabled',
  avatar: 'Felix'
};

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [editForm, setEditForm] = useState(DEFAULT_PROFILE);
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [roleError, setRoleError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error('Not logged in');
        return res.json();
      })
      .then(data => {
        if (data.user) {
          const userProfile = {
            name: data.user.name,
            role: data.user.role || 'User',
            email: data.user.email,
            joined: new Date(data.user.createdAt).toLocaleDateString() || 'Today',
            security: '2FA Enabled',
            avatar: data.user.avatar || 'Felix'
          };
          setProfile(userProfile);
          setEditForm(userProfile);
        }
      })
      .catch(() => {
        // Handle error if needed
      });
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    window.location.href = '/login';
  };

  const handleSave = () => {
    // We would normally POST to /api/auth/update here
    setProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm(profile);
    setIsEditing(false);
  };

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-72px)] bg-[#F8FAFC] mt-[132px] md:mt-[72px] ml-0 md:ml-[80px]">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold mb-4 transition-colors">
            <FiArrowLeft /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Profile</h1>
          <p className="text-slate-500 mt-1">Manage your personal information and account settings.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="hidden md:flex items-center gap-2 bg-white border border-slate-200 text-slate-700 font-semibold px-4 py-2 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
          >
            <FiEdit2 size={16} /> Edit Profile
          </button>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 p-8 md:p-12 shadow-sm w-full">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden shadow-lg border-4 border-white bg-indigo-50">
              <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${isEditing ? editForm.avatar : profile.avatar}`} alt="User Avatar" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-500 border-4 border-white rounded-full"></div>
            {isEditing && (
              <div className="mt-4 text-center">
                <label className="text-xs font-bold text-slate-400 uppercase">Avatar Seed</label>
                <input 
                  type="text" 
                  value={editForm.avatar} 
                  onChange={e => setEditForm({...editForm, avatar: e.target.value})}
                  className="w-full mt-1 px-3 py-1 bg-slate-50 border border-slate-200 rounded text-sm text-center focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left w-full">
            {isEditing ? (
              <div className="mb-6 space-y-3">
                <ValidatedInput
                  label="Full Name"
                  value={editForm.name}
                  onChange={e => setEditForm({...editForm, name: e.target.value})}
                  validate={(v) => Validators.minLength(v, 3, 'Name')}
                  onValidationError={setNameError}
                  required
                />
                <ValidatedInput
                  label="Job Role"
                  value={editForm.role}
                  onChange={e => setEditForm({...editForm, role: e.target.value})}
                  validate={(v) => Validators.maxLength(v, 50, 'Role')}
                  onValidationError={setRoleError}
                  required
                />
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">{profile.name}</h2>
                <p className="text-indigo-600 font-semibold mb-6">{profile.role}</p>
              </>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm shrink-0">
                  <FiMail />
                </div>
                <div className="text-left flex-1">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email</p>
                  {isEditing ? (
                    <ValidatedInput 
                      label=""
                      type="email" 
                      value={editForm.email} 
                      onChange={e => setEditForm({...editForm, email: e.target.value})}
                      validate={Validators.email}
                      onValidationError={setEmailError}
                      className="mt-1 mb-0"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-slate-700 truncate">{profile.email}</p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm shrink-0">
                  <FiUser />
                </div>
                <div className="text-left flex-1">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Account Type</p>
                  <p className="text-sm font-semibold text-slate-700">Administrator</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm shrink-0">
                  <FiCalendar />
                </div>
                <div className="text-left flex-1">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Joined</p>
                  <p className="text-sm font-semibold text-slate-700">{profile.joined}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-400 shadow-sm shrink-0">
                  <FiShield />
                </div>
                <div className="text-left flex-1">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Security</p>
                  {isEditing ? (
                    <select value={editForm.security} onChange={e => setEditForm({...editForm, security: e.target.value})} className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-sm font-semibold focus:ring-2 focus:ring-indigo-500 outline-none mt-1 text-emerald-600">
                      <option>2FA Enabled</option>
                      <option>Password Only</option>
                    </select>
                  ) : (
                    <p className="text-sm font-semibold text-emerald-600">{profile.security}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-10 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-center md:justify-start gap-4">
              {isEditing ? (
                <>
                  <button 
                    onClick={handleSave} 
                    disabled={!!nameError || !!emailError || !!roleError}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white hover:bg-indigo-700 font-bold rounded-xl transition-colors shadow-sm disabled:opacity-50"
                  >
                    <FiSave /> Save Changes
                  </button>
                  <button onClick={handleCancel} className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-600 hover:bg-slate-200 font-bold rounded-xl transition-colors">
                    <FiX /> Cancel
                  </button>
                </>
              ) : (
                <>
                  <button onClick={() => setIsEditing(true)} className="md:hidden flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl transition-colors">
                    <FiEdit2 /> Edit Profile
                  </button>
                  <button onClick={handleLogout} className="flex items-center justify-center gap-2 px-6 py-3 bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 font-bold rounded-xl transition-colors">
                    <FiLogOut /> Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
