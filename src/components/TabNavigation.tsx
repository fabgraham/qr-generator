import { InputType } from '@/types/qr';

interface TabNavigationProps {
  activeTab: InputType;
  onTabChange: (tab: InputType) => void;
}

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const LinkIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 14a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 1 0-7.07-7.07L10 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M14 10a5 5 0 0 0-7.07 0L4.1 12.83a5 5 0 1 0 7.07 7.07L14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  const TextIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6h16M4 12h10M4 18h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  const UserIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M4 20c2-4 6-6 8-6s6 2 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
  const tabs = [
    { id: 'url' as InputType, label: 'URL', icon: LinkIcon },
    { id: 'text' as InputType, label: 'Text', icon: TextIcon },
    { id: 'contact' as InputType, label: 'Contact', icon: UserIcon }
  ];

  return (
    <div className="flex -mx-8 -mt-8 px-8 pt-4 mb-6 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-t-md font-medium transition-all duration-200 border-b-2 ${
            activeTab === tab.id
              ? 'bg-[#EEE7FF] text-purple-800 border-gray-300'
              : 'bg-transparent text-gray-800 hover:bg-gray-100 border-gray-300'
          }`}
        >
          <span>{tab.icon()}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}
