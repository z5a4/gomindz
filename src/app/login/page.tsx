"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import ValidatedInput from '@/components/ValidatedInput';
import { Validators } from '@/lib/validation';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@slothui.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (emailError || passwordError || !email || !password) return;
    
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      
      if (!res.ok) {
        setError(data.error || 'Invalid email or password');
        setLoading(false);
      } else {
        router.push('/projects');
        router.refresh();
      }
    } catch (err) {
      setError('An unexpected error occurred');
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#F8FAFC] flex flex-col items-center justify-center z-[100] px-4">
      {/* Background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[40%] h-[40%] bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <div className="relative bg-white w-full max-w-md rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-10 border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-[64px] h-[64px] rounded-[20px] bg-gradient-to-br from-[#CAB3FA] via-[#655DF4] to-[#273BE0] flex items-center justify-center text-white font-extrabold text-[32px] mb-6 shadow-md">
            S
          </div>
          <h1 className="text-[28px] font-bold text-slate-900 tracking-tight mb-2">Welcome Back</h1>
          <p className="text-slate-500 text-sm text-center">Enter your credentials to access Project PlanetX</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm mb-6 font-medium border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-1">
          <ValidatedInput
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            validate={Validators.email}
            onValidationError={setEmailError}
            icon={<FiMail />}
            placeholder="admin@slothui.com"
            required
          />

          <ValidatedInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            validate={Validators.password}
            onValidationError={setPasswordError}
            icon={<FiLock />}
            placeholder="••••••••"
            required
          />

          <button 
            type="submit" 
            disabled={loading || !!emailError || !!passwordError}
            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'} <FiArrowRight />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <p className="text-center text-sm text-slate-500">
            Demo Credentials:<br />
            <span className="font-semibold text-slate-700">admin@slothui.com</span> / <span className="font-semibold text-slate-700">password123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
