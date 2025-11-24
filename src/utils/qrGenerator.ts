import { ContactData } from '@/types/qr';

export const generateQRUrl = (data: string, size: string = '300x300'): string => {
  const baseUrl = 'https://api.qrserver.com/v1/create-qr-code/';
  const params = new URLSearchParams({
    data: data,
    size: size,
    format: 'png'
  });
  
  return `${baseUrl}?${params.toString()}`;
};

export const generateVCard = (contact: ContactData): string => {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    contact.name ? `FN:${contact.name}` : '',
    contact.organization ? `ORG:${contact.organization}` : '',
    contact.phone ? `TEL:${contact.phone}` : '',
    contact.email ? `EMAIL:${contact.email}` : '',
    contact.website ? `URL:${contact.website}` : '',
    'END:VCARD'
  ].filter(Boolean);
  
  return lines.join('\n');
};

export const formatInputData = (inputType: string, inputData: string | ContactData): string => {
  switch (inputType) {
    case 'url':
      return inputData as string;
    case 'text':
      return inputData as string;
    case 'contact':
      return generateVCard(inputData as ContactData);
    default:
      return '';
  }
};