import { useState } from 'react';
import Header from '@/components/Header';
import TabNavigation from '@/components/TabNavigation';
import URLInput from '@/components/URLInput';
import TextInput from '@/components/TextInput';
import ContactInput from '@/components/ContactInput';
import QRDisplay from '@/components/QRDisplay';
import ActionButtons from '@/components/ActionButtons';
import { useQRGenerator } from '@/hooks/useQRGenerator';
import { InputType, ContactData } from '@/types/qr';

const initialContactData: ContactData = {
  name: '',
  phone: '',
  email: '',
  organization: '',
  website: ''
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<InputType>('url');
  const [urlInput, setUrlInput] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [contactInput, setContactInput] = useState<ContactData>(initialContactData);

  const getCurrentInputData = () => {
    switch (activeTab) {
      case 'url':
        return urlInput;
      case 'text':
        return textInput;
      case 'contact':
        return contactInput;
      default:
        return '';
    }
  };

  const { qrUrl, formattedData, isGenerating } = useQRGenerator(activeTab, getCurrentInputData());

  const renderInputSection = () => {
    switch (activeTab) {
      case 'url':
        return <URLInput value={urlInput} onChange={setUrlInput} />;
      case 'text':
        return <TextInput value={textInput} onChange={setTextInput} />;
      case 'contact':
        return <ContactInput value={contactInput} onChange={setContactInput} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5EEFB]">
      <div className="container mx-auto px-4 py-10">
        <Header />
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <div className="rounded-lg p-0">
                <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
                {renderInputSection()}
              </div>
            </div>

            {/* QR Code Display Section */}
            <div className="space-y-6">
              <QRDisplay 
                qrUrl={qrUrl} 
                data={formattedData} 
                isGenerating={isGenerating} 
              />
              <ActionButtons 
                qrUrl={qrUrl} 
                data={formattedData} 
                disabled={!formattedData} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
