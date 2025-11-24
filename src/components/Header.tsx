import Logo from '@/components/Logo';

export default function Header() {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center mb-4">
        <Logo size={64} />
      </div>
      <h1 className="text-4xl font-bold mb-2 text-purple-700">QR Code Generator</h1>
      <p className="text-lg text-gray-600">
        Generate QR codes for URLs, text and contact information
      </p>
    </header>
  );
}
