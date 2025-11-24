interface QRDisplayProps {
  qrUrl: string;
  data: string;
  isGenerating: boolean;
}

export default function QRDisplay({ qrUrl, data, isGenerating }: QRDisplayProps) {
  if (isGenerating) {
    return (
      <div className="rounded-lg p-8 text-center">
        <div className="animate-pulse">
          <div className="w-64 h-64 bg-gray-200 rounded-lg mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
        </div>
        <p className="text-gray-500 mt-4">Generating QR code...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-lg p-8 text-center">
        <div className="w-64 h-64 bg-gray-100 rounded-lg mx-auto flex items-center justify-center">
          <p className="text-xs text-gray-400 px-3 text-center">Fill in the information above to generate your QR code</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg p-8">
      <div className="text-center mb-6">
        <img
          src={qrUrl}
          alt="Generated QR Code"
          className="w-64 h-64 mx-auto rounded-lg border-2 border-gray-100"
        />
        <p className="text-sm text-gray-700 mt-3">Scan this QR code with your device</p>
      </div>
      
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">QR Code Data:</h4>
        <div className="bg-gray-50 rounded-md p-3">
          <p className="text-xs font-mono text-gray-600 break-all leading-relaxed">
            {data}
          </p>
        </div>
      </div>
    </div>
  );
}
