import React, { useState } from 'react';
import { Search, Filter, Plus, ChevronRight, Weight, Calendar, Heart, Trash2, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_ANIMALS } from '../mockData';
import { Animal } from '../types';
import { useLanguage } from '../LanguageContext';

const LivestockList: React.FC = () => {
  const { t, language } = useLanguage();
  const [animals, setAnimals] = useState<Animal[]>(MOCK_ANIMALS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('All');

  const filteredAnimals = animals.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) || a.tagId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || a.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const types = ['All', 'Cattle', 'Goat', 'Sheep', 'Poultry', 'Pig'];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-black text-primary-900 tracking-tight">
            {language === 'en' ? 'Your Herd / Mifugo Yako' : 'Mifugo Yako / Your Herd'}
          </h2>
          <p className="text-primary-700 font-medium text-sm mt-1 italic">
            {language === 'en' ? 'Manage and track animal health records.' : 'Simamia na ufuatilie rekodi za afya za mifugo.'}
          </p>
        </div>
        <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-2xl font-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
          <Plus className="w-5 h-5" />
          {t.addLivestock}
        </button>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-300 w-5 h-5" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search by name or Tag ID...' : 'Tafuta kwa jina au namba ya kitambulisho...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-primary-100 rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-5 py-3.5 rounded-2xl text-[10px] uppercase tracking-widest font-black whitespace-nowrap transition-all ${
                filterType === type 
                  ? 'bg-primary-900 text-white shadow-md' 
                  : 'bg-white border border-primary-100 text-primary-700 hover:border-primary-500'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence mode='popLayout'>
          {filteredAnimals.map((animal, idx) => (
            <motion.div
              layout
              key={animal.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-morphism overflow-hidden flex flex-col group card-hover bg-white border-primary-50"
            >
              <div className="relative h-56">
                <img src={animal.image} alt={animal.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm border border-white/20">
                  <span className="text-[10px] font-mono font-black text-primary-900 uppercase tracking-tighter">{animal.tagId}</span>
                </div>
                <div className={`absolute top-4 right-4 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md ${
                  animal.healthStatus === 'Healthy' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {animal.healthStatus}
                </div>
              </div>
              
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-display font-black text-slate-800 tracking-tight leading-none mb-1">{animal.name}</h3>
                    <p className="text-xs text-primary-600 font-black uppercase tracking-widest opacity-70">{animal.breed}</p>
                  </div>
                  <div className="w-11 h-11 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-300 group-hover:text-primary-600 transition-colors border border-primary-100 shadow-sm">
                    <Edit2 className="w-4 h-4 cursor-pointer" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-auto">
                  <div className="bg-primary-50/50 p-4 rounded-2xl border border-primary-50 shadow-inner">
                    <div className="flex items-center gap-2 text-primary-400 mb-2">
                       <Weight className="w-3.5 h-3.5" />
                       <span className="text-[9px] font-black uppercase tracking-widest">{t.weight}</span>
                    </div>
                    <p className="font-black text-slate-800 text-lg">{animal.weight} <span className="text-xs font-normal">kg</span></p>
                  </div>
                  <div className="bg-primary-50/50 p-4 rounded-2xl border border-primary-50 shadow-inner">
                    <div className="flex items-center gap-2 text-primary-400 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-[9px] font-black uppercase tracking-widest">{t.vaccinated}</span>
                    </div>
                    <p className="font-black text-slate-800 text-sm">
                      {animal.lastVaccination ? new Date(animal.lastVaccination).toLocaleDateString('en-GB') : 'N/A'}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between pt-5 border-t border-primary-50">
                  <button className="text-[10px] font-black uppercase tracking-widest text-primary-600 hover:text-primary-700 flex items-center gap-2 group/btn">
                    Records
                    <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                  <button className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredAnimals.length === 0 && (
        <div className="py-24 text-center glass-morphism rounded-[2rem]">
          <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-dashed border-primary-200">
            <Search className="w-10 h-10 text-primary-300" />
          </div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">
            {language === 'en' ? 'No animals found' : 'Hakuna mifugo iliyopatikana'}
          </h3>
          <p className="text-primary-600 mt-2 font-medium italic">"Jaribu kutafuta kwa jina lingine au kundi lingine."</p>
        </div>
      )}
    </div>
  );
};

export default LivestockList;
