'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { fetchInstances } from '@/lib/api';
import type { Instance } from '@/lib/types';

export default function DashboardPage() {
  const [instances, setInstances] = useState<Instance[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadInstances() {
      // Add fake delay for better UX
      await new Promise(r => setTimeout(r, 600));
      const data = await fetchInstances();
      // For demonstration if API is empty/fails: 
      if (data.length === 0) {
        setInstances([
          { instance: { instanceName: 'Zarpar-Main', state: 'open', status: 'open' } },
          { instance: { instanceName: 'Support-Channel', state: 'connecting', status: 'connecting' } },
          { instance: { instanceName: 'Marketing-Bots', state: 'close', status: 'close' } }
        ]);
      } else {
        setInstances(data);
      }
      setIsLoading(false);
    }
    loadInstances();
  }, []);

  const stats = {
    total: instances.length,
    connected: instances.filter(i => i.instance.status === 'open').length,
    disconnected: instances.filter(i => i.instance.status === 'close').length,
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center p-10 h-full">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto animate-fade-in space-y-8">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-[#7DA0CA]">Resumo das Instâncias</h2>
          <p className="text-[#A7EBF2] mt-1">Gere as tuas conexões WhatsApp num único lugar.</p>
        </div>
        <Link href="/dashboard/instances/new">
          <Button variant="primary" className="w-full md:w-auto font-bold shadow-lg shadow-[#00D4AA]/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Nova Instância
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="elevated" className="overflow-hidden relative group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#26658C]/20 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-[#26658C]/40"></div>
          <CardContent className="p-6">
            <div className="flex items-center justify-between pb-4">
              <p className="font-medium text-[#7DA0CA]">Total Instâncias</p>
              <div className="w-10 h-10 rounded-full bg-[#052659] flex items-center justify-center text-[#A7EBF2]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              </div>
            </div>
            <div className="text-4xl font-bold text-white">{stats.total}</div>
          </CardContent>
        </Card>
        
        <Card variant="default" className="border-[#00D4AA]/50 shadow-[0_0_15px_rgba(0,212,170,0.1)] relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#00D4AA]/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <CardContent className="p-6">
            <div className="flex items-center justify-between pb-4">
              <p className="font-medium text-[#00D4AA]">Conectadas</p>
              <div className="w-10 h-10 rounded-full bg-[#00D4AA]/20 flex items-center justify-center text-[#00D4AA]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
            </div>
            <div className="text-4xl font-bold text-white">{stats.connected}</div>
          </CardContent>
        </Card>

        <Card variant="elevated" className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF4757]/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <CardContent className="p-6">
            <div className="flex items-center justify-between pb-4">
              <p className="font-medium text-[#FF4757]">Desconectadas</p>
              <div className="w-10 h-10 rounded-full bg-[#FF4757]/20 flex items-center justify-center text-[#FF4757]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
              </div>
            </div>
            <div className="text-4xl font-bold text-white">{stats.disconnected}</div>
          </CardContent>
        </Card>
      </div>

      <Card variant="glass" className="border-[#26658C]/30 shadow-2xl mt-8">
        <CardHeader className="border-b border-[#052659] flex flex-row items-center justify-between">
          <div>
            <CardTitle>Instâncias Recentes</CardTitle>
            <CardDescription>Acompanhe o estado das suas últimas instâncias configuradas</CardDescription>
          </div>
          <Link href="/dashboard/instances" className="text-sm font-medium text-[#54ACBF] hover:text-[#A7EBF2] hidden sm:block">
            Ver todas &rarr;
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#021024] text-[#7DA0CA]">
                <tr>
                  <th className="px-6 py-4 font-medium">Nome da Instância</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#052659]">
                {instances.slice(0, 5).map((inst, idx) => (
                  <tr key={idx} className="hover:bg-[#052659]/30 transition-colors group">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#011C40] flex items-center justify-center text-white border border-[#26658C]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
                      </div>
                      <span className="font-semibold text-white">{inst.instance.instanceName}</span>
                    </td>
                    <td className="px-6 py-4">
                      {inst.instance.status === 'open' ? (
                        <Badge variant="success" pulse>Conectado</Badge>
                      ) : inst.instance.status === 'connecting' ? (
                        <Badge variant="warning">Aguardando QR Code</Badge>
                      ) : (
                        <Badge variant="danger">Desconectado</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4 justify-end flex">
                      <Link href={`/dashboard/instances/${inst.instance.instanceName}`}>
                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          Gerir
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
    </div>
  );
}
