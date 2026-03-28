export interface Instance {
  instance: {
    instanceName: string;
    state: string; // "connecting", "open", "close"
    status: string; // "connecting", "open", "close"
    serverUrl?: string;
  };
}

export interface InstanceStats {
  total: number;
  connected: number;
  disconnected: number;
  connecting: number;
}

export interface QRCodeData {
  pairingCode?: string;
  code?: string;
  base64?: string;
  count?: number;
}
