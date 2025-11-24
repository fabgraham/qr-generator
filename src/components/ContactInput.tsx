import { ContactData } from '@/types/qr';

interface ContactInputProps {
  value: ContactData;
  onChange: (value: ContactData) => void;
}

export default function ContactInput({ value, onChange }: ContactInputProps) {
  const handleChange = (field: keyof ContactData, fieldValue: string) => {
    onChange({ ...value, [field]: fieldValue });
  };

  const inputFields = [
    { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
    { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1 (555) 123-4567' },
    { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com' },
    { id: 'organization', label: 'Organization', type: 'text', placeholder: 'Company Name' },
    { id: 'website', label: 'Website', type: 'url', placeholder: 'https://johndoe.com' }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {inputFields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label htmlFor={`contact-${field.id}`} className="block text-sm font-medium text-gray-700">
              {field.label}
            </label>
            <input
              id={`contact-${field.id}`}
              type={field.type}
              value={value[field.id as keyof ContactData]}
              onChange={(e) => handleChange(field.id as keyof ContactData, e.target.value)}
              placeholder={field.placeholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange({ name: '', phone: '', email: '', organization: '', website: '' })}
        className="w-full mt-3 border border-gray-300 text-gray-800 py-2.5 rounded-md font-medium hover:bg-gray-900 hover:text-white transition-colors"
      >
        Clear All
      </button>
    </div>
  );
}
