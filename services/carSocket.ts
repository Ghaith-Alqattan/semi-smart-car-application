// services / carSocket.ts
import React from 'react';

export type TelemetryPacket = {
 type: 'telemetry';
 sensors: { frontCm: number; rightCm: number; leftCm: number; yawDeg: number };
 features: {
  adaptiveCruise: boolean;
  blindSpot: boolean;
  autoParking: boolean;
  emergencyStop: boolean;
 };
 cruise: {
  setpointCm: number;
  maxSpeed: number; // max km/h (10)
  targetSpeedKmh: number;
  followingDistance: 'short' | 'medium' | 'long';
  outSpeed: number;
  outTurn: number;
  headingSetpointDeg: number;
 };
 autopark: { active: boolean; stage: string; progress: number; side: 'left' | 'right' | 'none' };
 blindSpot: { active: boolean; leftWarning: boolean; rightWarning: boolean; beepLevel: number };
 final: { angleDeg: number; speed: number; turn: number; buzzerLevel: number };
};

export function useCarSocket(wsUrl: string) {
 const wsRef = React.useRef<WebSocket | null>(null);
 const [connected, setConnected] = React.useState(false);
 const [telemetry, setTelemetry] = React.useState<TelemetryPacket | null>(null);

 const send = React.useCallback((obj: any) => {
  const ws = wsRef.current;
  if (!ws || ws.readyState !== WebSocket.OPEN) return;
  ws.send(JSON.stringify(obj));
 }, []);

 React.useEffect(() => {
  let alive = true;
  let retryTimer: any = null;

  const connect = () => {
   if (!alive) return;
   const ws = new WebSocket(wsUrl);
   wsRef.current = ws;

   ws.onopen = () => {
    if (!alive) return;
    setConnected(true);
   };

   ws.onclose = () => {
    if (!alive) return;
    setConnected(false);
    retryTimer = setTimeout(connect, 800);
   };

   ws.onmessage = (ev) => {
    try {
     const msg = JSON.parse(ev.data);
     if (msg?.type === 'telemetry') setTelemetry(msg);
    } catch { }
   };
  };

  connect();

  return () => {
   alive = false;
   setConnected(false);
   if (retryTimer) clearTimeout(retryTimer);
   wsRef.current?.close();
   wsRef.current = null;
  };
 }, [wsUrl]);

 return { connected, telemetry, send };
}
