import React from 'react';
import { Check } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#141414] px-4 py-2.5 text-[12px] font-medium text-white shadow-lg">
      <Check className="h-3.5 w-3.5 text-emerald-400" />
      <span>{message}</span>
    </div>
  );
}
