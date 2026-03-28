'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { Badge } from '@/components/ui/Badge';
import { getQRCode, logoutInstance } from '@/lib/api';

export default function InstanceDetailsPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(true);
  const [qrCodeData, setQrCodeData] = useState<string | null>(null);
  const [status, setStatus] = useState('connecting'); // open, close, connecting
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;

    const fetchStatusAndQr = async () => {
      // 1. Get QR Code or Pairing Data
      // If it returns base64 string, the instance is waiting for connection.
      const data = await getQRCode(id);
      
      if (data && data.base64) {
        setQrCodeData(data.base64);
        setStatus('connecting');
      } else if (data && !data.base64) {
        // Connected or no QR needed
        setQrCodeData(null);
        setStatus('open');
      } else {
        // Failed
        setStatus('close');
      }
      setIsLoading(false);
    };

    fetchStatusAndQr();

    // Poll every 5s if still connecting
    if (status === 'connecting') {
      intervalId = setInterval(() => {
        fetchStatusAndQr();
      }, 5000);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [id, refreshKey, status]);

  const handleRefresh = () => {
    setIsLoading(true);
    setRefreshKey(prev => prev + 1);
  };

  const handleDisconnect = async () => {
    setIsLoading(true);
    await logoutInstance(id);
    setStatus('close');
    setQrCodeData(null);
    setIsLoading(false);
  };

  return (
    <div className="p-6 lg:p-10 max-w-4xl mx-auto space-y-8 animate-fade-in">
      <Link href="/dashboard/instances" className="inline-flex items-center text-sm font-medium text-[#54ACBF] hover:text-[#A7EBF2] transition-colors mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><path d="m15 18-6-6 6-6"/></svg>
        Voltar às instâncias
      </Link>
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#021024]/50 border border-[#023859] p-6 rounded-2xl w-full backdrop-blur-md">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#052659] border-2 border-[#5483B3] flex items-center justify-center text-white shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-white">{id}</h2>
              {status === 'open' ? (
                <Badge variant="success" pulse>Conectado</Badge>
              ) : status === 'connecting' ? (
                <Badge variant="warning">Aguardando QR</Badge>
              ) : (
                <Badge variant="danger">Offline</Badge>
              )}
            </div>
            <p className="text-[#7DA0CA]">WhatsApp Baileys Manager</p>
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#023859]">
          <Button variant="ghost" onClick={handleRefresh}>Atualizar Status</Button>
          {status === 'open' ? (
            <Button variant="danger" onClick={handleDisconnect}>Desconectar</Button>
          ) : (
            <Button variant="primary" onClick={handleRefresh}>Reconectar</Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* QR Code section */}
        <Card variant="glass" className="border-[#00D4AA]/30 flex flex-col justify-center shadow-[0_0_20px_rgba(0,212,170,0.05)] overflow-hidden relative min-h-[400px]">
          
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#00D4AA]/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#26658C] via-[#00D4AA] to-[#26658C]"></div>

          <CardContent className="p-10 flex flex-col items-center justify-center text-center relative z-10 h-full">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4 text-[#54ACBF]">
                <Spinner size="lg" />
                <p>A obter QR Code da Evolution API...</p>
              </div>
            ) : status === 'open' ? (
              <div className="flex flex-col items-center gap-4 animate-slide-up">
                <div className="w-24 h-24 rounded-full bg-[#2ED573]/20 flex items-center justify-center text-[#2ED573] border-4 border-[#2ED573]/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Aparelho Conectado com Sucesso!</h3>
                  <p className="text-[#A7EBF2]">A instância <strong>{id}</strong> está pronta para enviar e receber mensagens via n8n.</p>
                </div>
              </div>
            ) : qrCodeData ? (
              <div className="flex flex-col items-center animate-slide-up w-full">
                <div className="p-4 bg-white rounded-xl shadow-[0_0_30px_rgba(0,212,170,0.2)] mb-8 relative border-4 border-[#021024]">
                  {/* Decorative corner scanning reticles */}
                  <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-[#00D4AA] rounded-tl-sm"></div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-[#00D4AA] rounded-tr-sm"></div>
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-[#00D4AA] rounded-bl-sm"></div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-[#00D4AA] rounded-br-sm"></div>
                  
                  {/* Use a proper Next.js image component or img tag for base64 */}
                  <img src={qrCodeData} alt="WhatsApp QR Code" className="w-64 h-64 object-contain" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 text-center">Lê o QR Code</h3>
                <p className="text-[#7DA0CA] max-w-[280px]">
                  Abre o WhatsApp no teu telemóvel, vai a Dispositivos Ligados e aponta a câmara para este código.
                </p>
                
                <div className="mt-6 flex items-center justify-center gap-2 text-xs font-mono text-[#54ACBF] bg-[#023859] px-4 py-2 rounded-full border border-[#26658C]">
                  <span className="w-2 h-2 rounded-full bg-[#54ACBF] animate-ping"></span>
                  Polling for connection status...
                </div>
              </div>
            ) : (
                <div className="flex flex-col items-center gap-4 text-[#FF4757]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                  <p>Não foi possível gerar um QR Code. Clica em "Atualizar Status".</p>
                </div>
            )}
          </CardContent>
        </Card>

        {/* Info panel */}
        <div className="space-y-6">
          <Card variant="elevated" className="border-[#023859]">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="text-[#00D4AA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                Instruções de Configuração
              </h3>
              <ul className="space-y-4 text-sm text-[#A7EBF2]">
                <li className="flex gap-3">
                  <div className="min-w-6 h-6 rounded-full bg-[#052659] text-white flex items-center justify-center font-bold text-xs">1</div>
                  <span>Abre o WhatsApp no teu telefone.</span>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-6 h-6 rounded-full bg-[#052659] text-white flex items-center justify-center font-bold text-xs">2</div>
                  <span>Toca no Menu (Android) ou Definições (iOS) e escolhe "Dispositivos Ligados".</span>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-6 h-6 rounded-full bg-[#052659] text-white flex items-center justify-center font-bold text-xs">3</div>
                  <span>Clica em "Ligar um dispositivo".</span>
                </li>
                <li className="flex gap-3">
                  <div className="min-w-6 h-6 rounded-full bg-[#052659] text-white flex items-center justify-center font-bold text-xs">4</div>
                  <span>Aponta o teu telemóvel para este ecrã para ler o código QR.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card variant="elevated" className="border-[#023859]">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="text-[#54ACBF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                Webhook n8n Status
              </h3>
              <div className="p-4 bg-[#011C40] rounded-lg border border-[#26658C] font-mono text-xs">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[#7DA0CA]">Método HTTP</span>
                  <span className="text-white font-bold bg-[#26658C] px-2 py-0.5 rounded">POST</span>
                </div>
                <div className="w-full truncate text-[#A7EBF2] mb-3 pb-3 border-b border-[#052659]" title="http://n8n-quavcjya67n4oxw7lslk9087.204.168.179.190.sslip.io/webhook/583d039a-6ee7-49de-a242-34a4d88b7ccf">
                  .../webhook/583d039a-6ee7-49de-a242-34a4d88b7ccf
                </div>
                <div className="flex items-center gap-2 text-[#2ED573]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2ED573] animate-pulse"></span>
                  Ouvindo eventos da API Evolution
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
