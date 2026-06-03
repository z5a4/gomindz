'use client';

import React, { useState, useEffect } from 'react';

interface ValidatedTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  validate?: (value: string) => string | null;
  onValidationError?: (error: string | null) => void;
}

export default function ValidatedTextarea({ 
  label, 
  validate, 
  value, 
  onChange, 
  onValidationError,
  className = '',
  ...props 
}: ValidatedTextareaProps) {
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (validate) {
      const err = validate(value as string);
      if (onValidationError) onValidationError(err);
      setError(err);
    }
  }, [value, validate]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (onChange) onChange(e);
  };

  const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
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
        <textarea
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-3.5 rounded-xl border ${error && (touched || value) ? 'border-rose-300 bg-rose-50 focus:ring-rose-500/20 focus:border-rose-500' : 'border-slate-200 bg-slate-50 focus:bg-white focus:ring-indigo-500/10 focus:border-indigo-500'} focus:outline-none focus:ring-4 transition-all text-slate-800 placeholder-slate-400 font-medium text-[15px] resize-y`}
          {...props}
        />
      </div>
      {error && (touched || value) && (
        <p className="mt-2 text-xs font-bold text-rose-500 flex items-center gap-1">
          <span className="w-1 h-1 rounded-full bg-rose-500 inline-block"></span> {error}
        </p>
      )}
    </div>
  );
}
