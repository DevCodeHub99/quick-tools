'use client';

import { useState } from 'react';
import { CardContent } from '@/app/components/Card';
import { Input } from '@/app/components/Input';
import { Button } from '@/app/components/Button';
import QRCode from 'qrcode';
import Image from 'next/image';
import { toast } from 'sonner';

export function QRCodeGenerator() {
  const [text, setText] = useState('');
  const [qrCode, setQrCode] = useState('');

  const generateQR = async () => {
    if (!text) return;
    try {
      const url = await QRCode.toDataURL(text, {
        width: 300,
        margin: 2,
        color: { dark: '#1e2540', light: '#ffffff' },
      });
      setQrCode(url);
    } catch {
      toast.error('Error generating QR code');
    }
  };

  const downloadQR = () => {
    if (!qrCode) return;
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = 'qrcode.png';
    link.click();
  };

  return (
    <CardContent>
      <Input label="Text or URL" value={text} onChange={(e) => setText(e.target.value)} placeholder="https://example.com" />
      <Button onClick={generateQR} variant="primary" className="w-full">
        Generate QR Code
      </Button>
      {qrCode && (
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-white rounded-xl shadow-lg">
            <Image src={qrCode} alt="Generated QR Code" width={224} height={224} unoptimized />
          </div>
          <Button onClick={downloadQR} variant="secondary" className="w-full">
            Download QR Code
          </Button>
        </div>
      )}
    </CardContent>
  );
}
