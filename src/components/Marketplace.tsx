import React, { useState } from 'react';
import { ShoppingBag, Search, MapPin, Tag, ArrowUpRight, TrendingUp, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_MARKET } from '../mockData';
import { useLanguage } from '../LanguageContext';

const Marketplace: React.FC = () => {
  const { t, language } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Cattle', 'Goat', 'Sheep', 'Poultry', 'Feed', 'Product'];

  const filteredItems = MOCK_MARKET.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || item.type === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-display font-black text-primary-900 tracking-tight">
            {language === 'en' ? 'Sokoni / Marketplace' : 'Sokoni / Soko la Mifugo'}
          </h2>
          <p className="text-primary-700 font-medium text-sm mt-1 italic">{t.marketplaceSlogan}</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-2xl font-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <ShoppingBag className="w-5 h-5" />
            {t.postItem}
          </button>
        </div>
      </header>

      {/* Hero / Promo Section */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-emerald-900 p-10 text-white shadow-2xl">
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
          <ShoppingBag className="w-full h-full -rotate-12 translate-x-1/2" />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="bg-emerald-400 text-emerald-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
              {language === 'en' ? 'New Feature' : 'Kitu Kipya'}
            </span>
            <span className="text-xs text-emerald-100 font-bold italic">"{t.sokoMkononi}"</span>
          </div>
          <h3 className="text-4xl font-display font-black mb-6 tracking-tight">{t.marketInsights}</h3>
          <p className="text-emerald-100/80 text-sm leading-relaxed mb-8 font-medium">
            {language === 'en' 
              ? 'Get daily price updates from Pugu Market (Dar), Thetford Market (Arusha), and others. Negotiate directly with buyers using our secure chat system.'
              : 'Pata sasisho za bei za kila siku kutoka Soko la Pugu (Dar), Soko la Thetford (Arusha), na mengineyo. Jadiliana moja kwa moja na wanunuzi kwa kutumia mfumo wetu salama wa mazungumzo.'}
          </p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-widest">Boran Cattle price ↑ +5%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary-300 w-5 h-5" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search for livestock, feeds, or farm equipment...' : 'Tafuta mifugo, vyakula, au vifaa vya shamba...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-primary-100 rounded-3xl pl-14 pr-4 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                category === cat 
                  ? 'bg-primary-900 text-white shadow-lg' 
                  : 'bg-white border border-primary-100 text-primary-700 hover:border-primary-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-8">
        <AnimatePresence>
          {filteredItems.map((item, idx) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-morphism overflow-hidden flex flex-col group card-hover bg-white"
            >
              <div className="relative h-64">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                   <div className="bg-primary-900/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 shadow-xl">
                    <p className="text-[9px] text-primary-300 uppercase font-black tracking-widest leading-none mb-1">{t.price}</p>
                    <p className="font-black text-white leading-none text-lg">TZS {item.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm p-3 rounded-2xl text-primary-600 shadow-xl border border-white transform transition-all group-hover:scale-110 group-hover:rotate-12">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4 text-emerald-600">
                  <Tag className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.type}</span>
                </div>
                <h3 className="text-2xl font-display font-black text-slate-800 mb-3 tracking-tight leading-tight group-hover:text-primary-700 transition-colors">{item.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-8 leading-relaxed flex-1 font-medium italic opacity-80">
                  "{item.description}"
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-primary-50">
                  <div className="flex items-center gap-2">
                    <div className="bg-accent-50 p-2 rounded-xl text-accent-600">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-black text-slate-700 uppercase tracking-tighter">{item.location}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{t.seller}</p>
                    <p className="text-xs font-black text-primary-900">{item.sellerName}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

       {filteredItems.length === 0 && (
        <div className="py-24 text-center glass-morphism bg-white/10 border-dashed border-2 border-primary-200">
          <div className="w-20 h-20 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-primary-200" />
          </div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">
            {language === 'en' ? 'Kidokezo kikuu: Hamna bidhaa!' : 'Kidokezo kikuu: Hamna bidhaa!'} 
          </h3>
          <p className="text-primary-600 mt-2 font-medium italic">
            {language === 'en' ? 'Try searching for something else or browse another category.' : 'Jaribu kutafuta kitu kingine au kagua kundi lingine.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
