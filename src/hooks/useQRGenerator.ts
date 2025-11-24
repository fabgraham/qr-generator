import { useState, useEffect } from 'react';
import { ContactData } from '@/types/qr';
import { generateQRUrl, formatInputData } from '@/utils/qrGenerator';

export const useQRGenerator = (inputType: string, inputData: string | ContactData) => {
  const [qrUrl, setQrUrl] = useState<string>('');
  const [formattedData, setFormattedData] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const generateQR = async () => {
      if (!inputData || (typeof inputData === 'string' && !inputData.trim())) {
        setQrUrl('');
        setFormattedData('');
        setError('');
        return;
      }

      setIsGenerating(true);
      setError('');

      try {
        const formatted = formatInputData(inputType, inputData);
        setFormattedData(formatted);
        
        const url = generateQRUrl(formatted);
        setQrUrl(url);
      } catch (err) {
        setError('Failed to generate QR code');
        console.error('QR generation error:', err);
      } finally {
        setIsGenerating(false);
      }
    };

    const timeoutId = setTimeout(generateQR, 300);
    return () => clearTimeout(timeoutId);
  }, [inputType, inputData]);

  return { qrUrl, formattedData, isGenerating, error };
};