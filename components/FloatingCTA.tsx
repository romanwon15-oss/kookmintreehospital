import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="tel:010-9964-3778"
        className="flex items-center justify-center w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 hover:scale-110 transition-all duration-300 group relative"
        aria-label="전화 상담"
      >
        <Phone className="w-6 h-6" />
        <span className="absolute right-16 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          전화 상담
        </span>
      </a>
      
      <button
        onClick={() => alert("카카오톡 상담 채널로 이동합니다.")}
        className="flex items-center justify-center w-14 h-14 bg-yellow-400 text-stone-900 rounded-full shadow-lg hover:bg-yellow-500 hover:scale-110 transition-all duration-300 group relative"
        aria-label="카카오톡 상담"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-16 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          카카오톡 문의
        </span>
      </button>
    </div>
  );
};