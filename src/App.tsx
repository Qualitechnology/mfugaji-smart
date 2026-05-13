/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LivestockList from './components/LivestockList';
import AIVet from './components/AIVet';
import Marketplace from './components/Marketplace';
import { Bell, Search, Menu, X, Globe, Home, ClipboardList, HeartPulse, ShoppingBag } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'livestock':
        return <LivestockList />;
      case 'vet':
        return <AIVet />;
      case 'marketplace':
        return <Marketplace />;
      case 'community':
        return (
          <div className="flex flex-col items-center justify-center py-20 bg-white/50 glass-morphism rounded-3xl text-center px-6">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-6 text-primary-600">
              <Menu className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
              {language === 'en' ? 'Community Hub Coming Soon' : 'Kitovu cha Jamii Kinakuja Karibuni'}
            </h2>
            <p className="text-gray-500 max-w-md italic">
              {language === 'en' 
                ? 'Connect with fellow farmers (wafugaji) in your region. Share knowledge, discuss breeding techniques, and help each other grow.'
                : 'Ungana na wafugaji wenzako katika eneo lako. Shiriki maarifa, jadili mbinu za ufugaji, na msaidiane kukua.'}
            </p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: Home, label: t.dashboard },
    { id: 'livestock', icon: ClipboardList, label: t.livestock },
    { id: 'vet', icon: HeartPulse, label: t.vet },
    { id: 'marketplace', icon: ShoppingBag, label: t.marketplace },
  ];

  return (
    <div className="flex h-screen bg-slate-100 items-center justify-center font-sans text-slate-800">
      {/* Constraints for desktop viewing - making it look like a phone container */}
      <div className="w-full h-full lg:max-w-[480px] lg:h-[95vh] lg:rounded-[3rem] lg:shadow-2xl bg-primary-50 relative overflow-hidden lg:border-[8px] lg:border-slate-800 flex flex-col">
        
        {/* Top Header */}
        <header className="h-16 flex-shrink-0 bg-white/40 backdrop-blur-md border-b border-primary-100 px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <HeartPulse className="text-white w-5 h-5" />
            </div>
            <h1 className="font-display font-black text-lg text-primary-900 tracking-tight">Mfugaji Bora</h1>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleLanguage}
              className="px-2 py-1 bg-white border border-primary-100 rounded-lg text-[10px] font-black text-primary-700 shadow-sm"
            >
              {language === 'en' ? 'SW' : 'EN'}
            </button>
            <button className="p-2 relative text-slate-500 hover:bg-white rounded-xl transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 scrollbar-hide pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-lg border-t border-primary-100 px-4 flex items-center justify-around z-40 pb-safe">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 transition-all ${
                activeTab === item.id ? 'text-primary-600 scale-110' : 'text-slate-400'
              }`}
            >
              <item.icon className="w-6 h-6" strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
              {activeTab === item.id && (
                <motion.div 
                  layoutId="activeNav" 
                  className="w-1 h-1 bg-primary-600 rounded-full mt-0.5" 
                />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Decorative desktop elements */}
      <div className="hidden lg:block fixed top-10 left-10 text-slate-400 space-y-4">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-widest">Prototype v1.0</span>
        </div>
        <p className="text-xs max-w-xs leading-relaxed">
          Tanzania Livestock Management App. Designed for smallholder accessibility in rural and urban zones.
        </p>
      </div>
    </div>
  );
}


