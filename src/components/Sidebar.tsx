import React from 'react';
import { Home, ClipboardList, ShoppingBag, MessageSquare, HeartPulse, User, Settings, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { t, language } = useLanguage();

  const menuItems = [
    { id: 'dashboard', icon: Home, label: t.dashboard, sublabel: language === 'en' ? 'Nyumbani' : 'Dashboard' },
    { id: 'livestock', icon: ClipboardList, label: t.livestock, sublabel: language === 'en' ? 'Mifugo' : 'Livestock' },
    { id: 'vet', icon: HeartPulse, label: t.vet, sublabel: language === 'en' ? 'Daktari AI' : 'AI Vet' },
    { id: 'marketplace', icon: ShoppingBag, label: t.marketplace, sublabel: language === 'en' ? 'Sokoni' : 'Marketplace' },
    { id: 'community', icon: MessageSquare, label: t.community, sublabel: language === 'en' ? 'Jamii' : 'Community' },
  ];

  const bottomItems = [
    { id: 'profile', icon: User, label: language === 'en' ? 'Profile' : 'Wasifu' },
    { id: 'settings', icon: Settings, label: language === 'en' ? 'Settings' : 'Mipangilio' },
  ];

  return (
    <div className="h-full w-64 bg-primary-900 text-white flex flex-col p-6">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
          <HeartPulse className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display font-black text-xl tracking-tight leading-tight">Mfugaji Bora</h1>
          <p className="text-[10px] text-primary-400 font-bold uppercase tracking-wider">Smart Tech</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-primary-500 text-white font-bold shadow-lg' 
                : 'hover:bg-primary-800 text-primary-100'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            <div className="flex flex-col items-start leading-none overflow-hidden">
              <span className="text-sm font-bold truncate">{item.label}</span>
              <span className="text-[9px] opacity-60 font-medium uppercase tracking-wider">{item.sublabel}</span>
            </div>
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-primary-800 space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-primary-800 text-primary-200 transition-all"
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 p-5 bg-primary-800 rounded-3xl border border-primary-700/50">
        <div className="flex items-center gap-2 mb-2 text-primary-400">
          <Info className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Village Tip</span>
        </div>
        <p className="text-[10px] text-primary-100 leading-relaxed font-medium">
          Regional vets in Arusha are seeing higher yields with early tracking.
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
