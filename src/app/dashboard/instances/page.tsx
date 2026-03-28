'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Spinner } from '@/components/ui/Spinner';
import { Input } from '@/components/ui/Input';
import { fetchInstances, deleteInstance } from '@/lib/api';
import type { Instance } from '@/lib/types';
import { Modal } from '@/components/ui/Modal';

export default function InstancesPage() {
  const [instances, setInstances] = useState<Instance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [instanceToDelete, setInstanceToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadInstances = async () => {
    setIsLoading(true);
    const data = await fetchInstances();
    // Fake data logic for demonstration
    if (data.length === 0) {
      setInstances([
        { instance: { instanceName: 'Zarpar-Main', state: 'open', status: 'open' } },
        { instance: { instanceName: 'Customer-Service-1', state: 'open', status: 'open' } },
        { instance: { instanceName: 'Sales-Bot', state: 'connecting', status: 'connecting' } },
        { instance: { instanceName: 'Finance', state: 'close', status: 'close' } }
      ]);
    } else {
      setInstances(data);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadInstances();
  }, []);

  const handleDelete = async () => {
    if (!instanceToDelete) return;
    setIsDeleting(true);
    await deleteInstance(instanceToDelete);
    // Fake remove for UI purposes
    setInstances(prev => prev.filter(i => i.instance.instanceName !== instanceToDelete));
    setIsDeleting(false);
    setDeleteModalOpen(false);
    setInstanceToDelete(null);
  };

  const filteredInstances = instances.filter(i => 
    i.instance.instanceName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">Todas as Instâncias</h2>
          <p className="text-[#A7EBF2] mt-1">Conecta e gere os teus números de WhatsApp.</p>
        </div>
        <Link href="/dashboard/instances/new">
          <Button variant="primary" className="font-bold shadow-lg shadow-[#00D4AA]/20">
            Nova Instância
          </Button>
        </Link>
      </div>

      <Card variant="glass" className="border-[#26658C]/30 p-2 shadow-xl">
        <div className="p-4 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 w-full max-w-md">
            <Input 
              placeholder="Pesquisar instâncias..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>}
            />
          </div>
          <Button variant="secondary" onClick={loadInstances} title="Atualizar">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isLoading ? "animate-spin" : ""}><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/></svg>
          </Button>
        </div>

        {isLoading ? (
          <div className="p-12 flex justify-center"><Spinner /></div>
        ) : filteredInstances.length === 0 ? (
          <div className="p-16 text-center text-[#7DA0CA] flex flex-col items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="opacity-50 mb-4"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
            <p className="text-lg">Nenhuma instância encontrada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-4">
            {filteredInstances.map((inst, idx) => (
              <Card key={idx} variant="elevated" className="border-[#023859] hover:border-[#26658C] transition-all group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#011C40] border border-[#26658C] flex items-center justify-center text-[#00D4AA] shadow-inner">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /></svg>
                    </div>
                    {inst.instance.status === 'open' ? (
                      <Badge variant="success" pulse>Conectado</Badge>
                    ) : inst.instance.status === 'connecting' ? (
                      <Badge variant="warning">Aguardando QR</Badge>
                    ) : (
                      <Badge variant="danger">Offline</Badge>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-1 truncate" title={inst.instance.instanceName}>
                    {inst.instance.instanceName}
                  </h3>
                  <p className="text-sm text-[#7DA0CA] mb-6">
                    Integração: WHATSAPP-BAILEYS
                  </p>
                  
                  <div className="flex items-center gap-3 pt-4 border-t border-[#023859]">
                    <Link href={`/dashboard/instances/${inst.instance.instanceName}`} className="flex-1">
                      <Button variant={inst.instance.status === 'open' ? 'secondary' : 'primary'} className="w-full">
                        {inst.instance.status === 'open' ? 'Gerir' : 'Ler QR Code'}
                      </Button>
                    </Link>
                    <Button 
                      variant="danger" 
                      className="px-3"
                      onClick={() => {
                        setInstanceToDelete(inst.instance.instanceName);
                        setDeleteModalOpen(true);
                      }}
                      title="Eliminar"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Card>

      <Modal 
        isOpen={deleteModalOpen} 
        onClose={() => setDeleteModalOpen(false)}
        title="Eliminar Instância"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>Cancelar</Button>
            <Button variant="danger" onClick={handleDelete} isLoading={isDeleting}>Eliminar</Button>
          </>
        }
      >
        <p className="text-[#A7EBF2]">Tens a certeza que desejas eliminar a instância <strong>{instanceToDelete}</strong>? Esta ação apagará todas as conexões e configurações para este número.</p>
      </Modal>
    </div>
  );
}
