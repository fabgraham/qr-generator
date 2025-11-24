import { useState, useEffect } from 'react';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
}

const MAX_CHARS = 1000;

export default function TextInput({ value, onChange }: TextInputProps) {
  useEffect(() => {
    // no-op: character count removed
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= MAX_CHARS) {
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor="text-input" className="block text-sm font-medium text-gray-700">
        Text Content
      </label>
      <textarea
        id="text-input"
        value={value}
        onChange={handleChange}
        placeholder="Enter any text content here..."
        rows={6}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
      />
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
