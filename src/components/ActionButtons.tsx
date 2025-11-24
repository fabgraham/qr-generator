import { useState } from 'react';

interface ActionButtonsProps {
  qrUrl: string;
  data: string;
  disabled?: boolean;
}

export default function ActionButtons({ qrUrl, data, disabled = false }: ActionButtonsProps) {
  const [copySuccess, setCopySuccess] = useState(false);

  const downloadQR = () => {
    if (!qrUrl) return;

    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `qr-code-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyData = async () => {
    if (!data) return;

    try {
      await navigator.clipboard.writeText(data);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={downloadQR}
        disabled={disabled || !qrUrl}
        className="flex-1 flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-800 py-3 px-6 rounded-lg font-medium hover:bg-[#D0C0FF] active:bg-[#B38CFF] hover:text-gray-800 active:text-gray-800 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 21h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Download
      </button>

      <button
        onClick={copyData}
        disabled={disabled || !data}
        className="flex-1 flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-800 py-3 px-6 rounded-lg font-medium hover:bg-[#D0C0FF] active:bg-[#B38CFF] hover:text-gray-800 active:text-gray-800 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {copySuccess ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="9" y="9" width="10" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
            <rect x="5" y="3" width="10" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
        {copySuccess ? 'Copied!' : 'Copy Data'}
      </button>
    </div>
  );
}
