import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

let scannerInstance = null;

export default function BarcodeScanner({ onScan, onError }) {
  const [status, setStatus] = useState('idle'); // idle | starting | scanning | stopped | error
  const [errorMsg, setErrorMsg] = useState('');
  const idRef = useRef(`scanner-${Math.random().toString(36).slice(2)}`);

  const startScanner = async () => {
    setStatus('starting');
    setErrorMsg('');
    try {
      const cameras = await Html5Qrcode.getCameras();
      if (!cameras?.length) {
        setErrorMsg('No camera found on this device.');
        setStatus('error');
        return;
      }

      scannerInstance = new Html5Qrcode(idRef.current);
      await scannerInstance.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 150 } },
        (decodedText) => {
          stopScanner();
          onScan(decodedText);
        },
        () => {} // silent decode errors
      );
      setStatus('scanning');
    } catch (err) {
      setErrorMsg('Camera access denied or not available.');
      setStatus('error');
      if (onError) onError(err);
    }
  };

  const stopScanner = async () => {
    try {
      if (scannerInstance) {
        await scannerInstance.stop();
        scannerInstance.clear();
        scannerInstance = null;
      }
    } catch {}
    setStatus('stopped');
  };

  // Clean up on unmount
  useEffect(() => {
    return () => { stopScanner(); };
  }, []);

  return (
    <div className="space-y-3">
      <div id={idRef.current} className="w-full rounded-lg overflow-hidden bg-gray-100 min-h-[200px]" />

      {errorMsg && (
        <p className="text-red-600 text-sm bg-red-50 rounded-lg p-3">❌ {errorMsg}</p>
      )}

      <div className="flex gap-3">
        {status !== 'scanning' && (
          <button
            onClick={startScanner}
            disabled={status === 'starting'}
            className="btn-primary flex-1"
          >
            {status === 'starting' ? '⏳ Starting camera...' : '📷 Start Scanner'}
          </button>
        )}
        {status === 'scanning' && (
          <button onClick={stopScanner} className="btn-secondary flex-1">
            ⏹ Stop Scanner
          </button>
        )}
      </div>

      {status === 'scanning' && (
        <p className="text-sm text-center text-gray-500 animate-pulse">
          🔍 Scanning — point camera at barcode or QR code
        </p>
      )}
    </div>
  );
}
