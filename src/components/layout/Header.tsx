'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Header() {
  const pathname = usePathname();
  
  // Create a readable title from pathname
  const getTitle = () => {
    if (pathname === '/dashboard') return 'Visão Geral';
    if (pathname === '/dashboard/instances') return 'Gestão de Instâncias';
    if (pathname === '/dashboard/instances/new') return 'Criar Nova Instância';
    if (pathname.includes('/dashboard/instances/')) return 'Detalhes da Instância';
    return 'Dashboard';
  };

  return (
    <header className="h-20 bg-[#021024]/80 backdrop-blur-md border-b border-[#023859] px-6 lg:px-10 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle would go here */}
        <h1 className="text-xl md:text-2xl font-semibold text-white">
          {getTitle()}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-[#7DA0CA] hover:text-white rounded-full hover:bg-[#052659] transition-colors relative">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#00D4AA] animate-pulse"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-[#023859]">
          <div className="w-10 h-10 rounded-full bg-[#052659] border-2 border-[#5483B3] overflow-hidden flex items-center justify-center">
             <span className="text-sm font-bold text-[#A7EBF2]">Z</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-white">ZARPAR Admin</p>
            <p className="text-xs text-[#7DA0CA]">Administrador</p>
          </div>
        </div>
      </div>
    </header>
  );
}
