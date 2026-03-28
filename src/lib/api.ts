import { API_CONFIG, authHeaders } from './constants';
import type { Instance, QRCodeData } from './types';

// Use Next.js Server Actions or API routes for CORS safety if called from browser,
// but since this is a management dash, direct calls are fine if CORS is enabled on API.
// We will assume these are called from Next.js server components or server actions.

export async function fetchInstances(): Promise<Instance[]> {
  try {
    const res = await fetch(`${API_CONFIG.evolutionBaseUrl}/instance/fetchInstances`, {
      method: 'GET',
      headers: authHeaders,
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch instances');
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
}

export async function createInstance(instanceName: string): Promise<any> {
  const res = await fetch(`${API_CONFIG.evolutionBaseUrl}/instance/create`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({
      instanceName,
      qrcode: true,
      integration: "WHATSAPP-BAILEYS",
    }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message?.toString() || 'Failed to create instance');
  }
  return res.json();
}

export async function getQRCode(instanceName: string): Promise<QRCodeData | null> {
  try {
    const res = await fetch(`${API_CONFIG.evolutionBaseUrl}/instance/connect/${instanceName}`, {
      method: 'GET',
      headers: authHeaders,
      cache: 'no-store',
    });
    // Evolution API returns the base64 or pairing code
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('QR Code error:', error);
    return null;
  }
}

export async function deleteInstance(instanceName: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_CONFIG.evolutionBaseUrl}/instance/delete/${instanceName}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    return res.ok;
  } catch (error) {
    return false;
  }
}

export async function logoutInstance(instanceName: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_CONFIG.evolutionBaseUrl}/instance/logout/${instanceName}`, {
      method: 'DELETE',
      headers: authHeaders,
    });
    return res.ok;
  } catch (error) {
    return false;
  }
}

export async function triggerN8nWebhook(payload: any): Promise<boolean> {
  try {
    const res = await fetch(API_CONFIG.n8nWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch (error) {
    console.error('n8n error:', error);
    return false;
  }
}
