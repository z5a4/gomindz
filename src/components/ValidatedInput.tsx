'use client';

import React, { useState, useEffect } from 'react';

interface ValidatedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  validate?: (value: string) => string | null;
  onValidationError?: (error: string | null) => void;
}

export default function ValidatedInput({ 
  label, 
  icon, 
  validate, 
  value, 
  onChange, 
  onValidationError,
  className = '',
  ...props 
}: ValidatedInputProps) {
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  // Re-validate when value or validate function changes
  useEffect(() => {
    if (validate) {
      const err = validate(value as string);
      if (onValidationError) onValidationError(err);
      setError(err);
    }
  }, [value, validate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) onChange(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setTouched(true);
    if (validate) {
      const err = validate(e.target.value);
      setError(err);
      if (onValidationError) onValidationError(err);
    }
    if (props.onBlur) props.onBlur(e);
  };

  return (
    <div className={`mb-5 ${className}`}>
      <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide text-[11px]">{label}</label>
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        )}
        <input
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full ${icon ? 'pl-10' : 'px-4'} pr-3 py-3 rounded-xl border ${error && (touched || Boolean(value)) ? 'border-rose-300 bg-rose-50 focus:ring-rose-500/20 focus:border-rose-500' : 'border-slate-200 bg-slate-50 focus:bg-white focus:ring-indigo-500/10 focus:border-indigo-500'} focus:outline-none focus:ring-4 transition-all text-slate-800 placeholder-slate-400 font-medium text-[15px]`}
          {...props}
        />
      </div>
      {error && (touched || Boolean(value)) && (
        <p className="mt-2 text-xs font-bold text-rose-500 flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-rose-500 inline-block"></span> {error}
        </p>
      )}
    </div>
  );
}
