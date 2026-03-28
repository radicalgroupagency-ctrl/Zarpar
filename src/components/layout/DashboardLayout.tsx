'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { supabase } from '@/lib/supabase';
import { Spinner } from '@/components/ui/Spinner';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        // Redireciona para o login se não houver sessão
        router.push('/');
      } else {
        setIsLoadingAuth(false);
      }
    };

    checkUser();

    // Listen for auth changes (like token expiration or sign out from another tab)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  if (isLoadingAuth) {
    return (
      <div className="flex h-screen w-full bg-[#011C40] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-[#011C40] text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-64 relative z-10 transition-all duration-300">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#011C40] via-[#021024] to-[#011C40]">
          {children}
        </main>
      </div>
    </div>
  );
}
