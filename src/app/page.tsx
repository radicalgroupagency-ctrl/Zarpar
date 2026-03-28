'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent } from '@/components/ui/Card';
import { supabase } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      // Login bem-sucedido
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      // Mensagens customizadas de erro para melhorar a UX
      if (err.message.includes('Invalid login credentials')) {
        setError('Email ou palavra-passe incorretos.');
      } else {
        setError(err.message || 'Ocorreu um erro ao tentar iniciar sessão.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-[#011C40] via-[#021024] to-[#011C40]">
      
      {/* Decorative blurred background shapes matching color palette */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#00D4AA]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#26658C]/20 blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-md animate-slide-up z-10">
        <div className="text-center mb-10">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-[#00D4AA] to-[#26658C] flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,212,170,0.3)]">
            <span className="text-4xl font-bold tracking-wider text-[#021024]">Z</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo ao ZARPAR</h1>
          <p className="text-[#7DA0CA]">Gerenciador de instâncias WhatsApp</p>
        </div>

        <Card className="border-[#26658C]/30 shadow-[0_20px_50px_rgba(2,16,36,0.6)]">
          <CardContent className="pt-8">
            <form onSubmit={handleLogin} className="space-y-6">
              
              {error && (
                <div className="p-3 bg-[#FF4757]/10 border border-[#FF4757]/30 text-[#FF4757] rounded-lg text-sm mb-4">
                  {error}
                </div>
              )}

              <Input 
                label="Email" 
                type="email" 
                placeholder="admin@zarpar.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                }
              />

              <Input 
                label="Password" 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                }
              />

              <div className="flex items-center justify-between mt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-[#023859] bg-[#011C40] text-[#00D4AA] focus:ring-[#00D4AA] w-4 h-4 cursor-pointer" />
                  <span className="text-sm text-[#7DA0CA]">Lembrar-me</span>
                </label>
              </div>

              <Button 
                type="submit" 
                className="w-full mt-6 flex justify-center py-6 text-lg tracking-wide rounded-xl shadow-lg border border-[#00D4AA]/50 font-bold"
                isLoading={isLoading}
              >
                {!isLoading && 'Entrar no Painel'}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <p className="text-center text-[#5483B3] text-sm mt-8">
          Integrado com Evolution API & n8n
        </p>
      </div>
    </div>
  );
}
