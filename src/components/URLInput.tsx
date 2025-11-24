import { useState } from 'react';

interface URLInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function URLInput({ value, onChange }: URLInputProps) {
  const [error, setError] = useState<string>('');

  const validateURL = (url: string) => {
    if (!url) {
      setError('');
      return;
    }

    try {
      new URL(url);
      setError('');
    } catch {
      setError('Please enter a valid URL');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    validateURL(newValue);
  };

  return (
    <div className="space-y-2">
      <label htmlFor="url-input" className="block text-sm font-medium text-gray-700">
        Website URL
      </label>
      <input
        id="url-input"
        type="url"
        value={value}
        onChange={handleChange}
        placeholder="https://example.com"
        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      <button
        type="button"
        onClick={() => onChange('')}
        className="w-full mt-3 border border-gray-300 text-gray-800 py-2.5 rounded-md font-medium hover:bg-gray-900 hover:text-white transition-colors"
      >
        Clear All
      </button>
    </div>
  );
}
