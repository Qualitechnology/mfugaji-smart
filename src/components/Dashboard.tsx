import React from 'react';
import { Users, TrendingUp, AlertTriangle, Calendar, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { MOCK_ANIMALS, MOCK_MARKET } from '../mockData';
import { useLanguage } from '../LanguageContext';

const Dashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const totalAnimals = MOCK_ANIMALS.length;
  const sickAnimals = MOCK_ANIMALS.filter(a => a.healthStatus === 'Sick').length;

  return (
    <div className="space-y-8 pb-10">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-display font-black text-primary-900 tracking-tight">{t.welcome}</h2>
          <p className="text-primary-700 font-medium text-sm">"{t.slogan}"</p>
        </div>
        <button className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-2xl font-bold hover:shadow-lg transition-all">
          <PlusCircle className="w-5 h-5" />
          {t.addLivestock}
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: t.totalHerd, val: totalAnimals, icon: Users, color: 'bg-primary-100 text-primary-700', sub: language === 'en' ? 'Mifugo yote' : 'Total Herd' },
          { label: t.healthAlerts, val: sickAnimals, icon: AlertTriangle, color: 'bg-red-50 text-red-600', sub: language === 'en' ? 'Arifa za afya' : 'Health alerts' },
          { label: t.marketTrends, val: '+12%', icon: TrendingUp, color: 'bg-accent-100 text-accent-700', sub: language === 'en' ? 'Mwenendo wa soko' : 'Market trends' },
          { label: t.nextTask, val: t.vaccination, icon: Calendar, color: 'bg-blue-50 text-blue-600', sub: language === 'en' ? 'Kazi ijayo' : 'Next task' },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-morphism p-6 flex items-center justify-between card-hover"
          >
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black mt-1 text-slate-800">{stat.val}</h3>
              <p className="text-[10px] text-slate-400 mt-1 font-bold">{stat.sub}</p>
            </div>
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center shadow-inner`}>
              <stat.icon className="w-7 h-7" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Recent Animals Table */}
        <div className="glass-morphism overflow-hidden">
          <div className="p-6 border-b border-primary-50 flex justify-between items-center bg-white">
            <h3 className="font-display font-black text-xl text-primary-900 tracking-tight">{t.recentHerd}</h3>
            <button className="text-xs font-black text-primary-600 hover:tracking-wider transition-all uppercase underline underline-offset-4">{t.viewAll}</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary-50 text-left">
                  <th className="px-6 py-4 text-[10px] font-black text-primary-700 uppercase tracking-widest">Animal</th>
                  <th className="px-6 py-4 text-[10px] font-black text-primary-700 uppercase tracking-widest">{t.tagId}</th>
                  <th className="px-6 py-4 text-[10px] font-black text-primary-700 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-primary-700 uppercase tracking-widest">{t.weight}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary-50">
                {MOCK_ANIMALS.map((animal) => (
                  <tr key={animal.id} className="hover:bg-primary-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={animal.image} alt={animal.name} className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow-sm" />
                        <div>
                          <p className="text-sm font-bold text-slate-800">{animal.name}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{animal.breed}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-mono font-black text-primary-700 bg-primary-100 px-2 py-1 rounded-lg tracking-widest">{animal.tagId}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        animal.healthStatus === 'Healthy' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {animal.healthStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-700">
                      {animal.weight} <span className="text-xs font-medium text-slate-400">kg</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Marketplace Preview */}
        <div className="space-y-6">
          <div className="bg-accent-100 rounded-[2rem] p-6 shadow-lg border border-accent-200">
            <h3 className="font-display font-black text-xl mb-6 text-accent-800 tracking-tight uppercase">{t.localMarket}</h3>
            <div className="space-y-4">
              {MOCK_MARKET.slice(0, 2).map((item) => (
                <div key={item.id} className="flex gap-4 p-3 bg-white/60 rounded-2xl border border-white hover:bg-white transition-all cursor-pointer">
                  <img src={item.imageUrl} alt={item.title} className="w-16 h-16 rounded-xl object-cover shadow-sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-black text-slate-800 truncate leading-tight mb-1">{item.title}</p>
                    <p className="text-sm text-primary-700 font-black">TZS {item.price.toLocaleString()}</p>
                    <p className="text-[9px] text-accent-700 font-black uppercase tracking-widest mt-1">{item.location}</p>
                  </div>
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-accent-200">
                <p className="text-[10px] font-bold text-accent-700 mb-3 uppercase tracking-widest text-center">{t.marketIndex}: <span className="text-emerald-600 font-black">↑ +2.4%</span></p>
                <button className="w-full py-3 bg-accent-700 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-accent-800 transition-colors shadow-md">
                  {language === 'en' ? 'Browse Store' : 'Vinunua vya Duka'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
