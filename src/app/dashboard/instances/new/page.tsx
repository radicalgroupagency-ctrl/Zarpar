'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { createInstance, triggerN8nWebhook } from '@/lib/api';

export default function NewInstancePage() {
  const router = useRouter();
  const [instanceName, setInstanceName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!instanceName.trim()) {
      setError('O nome da instância é obrigatório.');
      return;
    }
    
    // Basic validation for Evolution API instance name pattern
    if (!/^[a-zA-Z0-9-_]+$/.test(instanceName)) {
      setError('O nome só pode conter letras, números, hífens ou underscores.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // 1. Create the instance
      await createInstance(instanceName);
      
      // 2. Notify n8n that a new instance is being setup
      await triggerN8nWebhook({ 
        action: 'instance_created', 
        instanceName: instanceName,
        timestamp: new Date().toISOString()
      });

      // 3. Redirect to the instance details page to show the QR Code
      router.push(`/dashboard/instances/${instanceName}`);
      
    } catch (err: any) {
      setError(err.message || 'Falha ao criar a instância. Tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 lg:p-10 max-w-3xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h2 className="text-3xl font-bold text-white">Nova Instância</h2>
        <p className="text-[#A7EBF2] mt-1">Cria uma nova ligação WhatsApp Baileys para o teu sistema.</p>
      </div>

      <Card variant="glass" className="border-[#00D4AA]/30 shadow-[0_0_30px_rgba(0,212,170,0.1)]">
        <CardHeader className="border-b border-[#052659]">
          <CardTitle>Configurar Conexão</CardTitle>
          <CardDescription>
            Insira os detalhes para criar uma nova instância na Evolution API. 
            Após a criação, serás redirecionado para ler o QR Code.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="space-y-4">
              <Input
                label="Nome da Instância"
                placeholder="ex: atendimento-vendas"
                value={instanceName}
                onChange={(e) => setInstanceName(e.target.value)}
                error={error}
                required
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>}
              />
              <p className="text-xs text-[#5483B3]">
                Este nome será usado para identificar o número no sistema e na API. Evita espaços.
              </p>
            </div>

            <div className="p-4 bg-[#052659]/30 rounded-lg border border-[#26658C] flex items-start gap-4">
              <div className="p-2 bg-[#00D4AA]/20 rounded text-[#00D4AA] shrink-0 mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <div>
                <h4 className="font-semibold text-[#A7EBF2] mb-1">Ações Automáticas</h4>
                <p className="text-sm text-[#7DA0CA] leading-snug">
                  Ao criares esta instância, a <strong className="text-white">Evolution API</strong> fará a inicialização automática e o 
                  teu fluxo de <strong className="text-white">n8n</strong> associado (Webhook) será notificado para estar pronto para receber mensagens.
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-[#023859] justify-end">
              <Button type="button" variant="ghost" onClick={() => router.back()}>
                Cancelar
              </Button>
              <Button type="submit" variant="primary" isLoading={isLoading} className="px-8 shadow-lg shadow-[#00D4AA]/20">
                Gerar Instância & Ler QR
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
      
    </div>
  );
}
