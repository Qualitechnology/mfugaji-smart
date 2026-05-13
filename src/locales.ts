export type Language = 'en' | 'sw';

export interface Translations {
  dashboard: string;
  livestock: string;
  vet: string;
  marketplace: string;
  community: string;
  welcome: string;
  slogan: string;
  totalHerd: string;
  healthAlerts: string;
  marketTrends: string;
  nextTask: string;
  recentHerd: string;
  viewAll: string;
  localMarket: string;
  addLivestock: string;
  searchPlaceholder: string;
  healthStatus: string;
  tagId: string;
  weight: string;
  vaccinated: string;
  healthRecords: string;
  marketplaceSlogan: string;
  postItem: string;
  marketInsights: string;
  sokoMkononi: string;
  seller: string;
  price: string;
  location: string;
  aiVetTitle: string;
  aiVetSlogan: string;
  describeSymptoms: string;
  disclaimer: string;
  analyzing: string;
  vetInitial: string;
  vaccination: string;
  marketIndex: string;
}

export const locales: Record<Language, Translations> = {
  en: {
    dashboard: 'Dashboard',
    livestock: 'Livestock',
    vet: 'AI Vet',
    marketplace: 'Marketplace',
    community: 'Community',
    welcome: 'Welcome, Farmer!',
    slogan: 'A good farmer is an informed one.',
    totalHerd: 'Total Herd',
    healthAlerts: 'Health Alerts',
    marketTrends: 'Market Trends',
    nextTask: 'Next Task',
    recentHerd: 'Recent Herd',
    viewAll: 'View All',
    localMarket: 'Local Market',
    addLivestock: 'Add Livestock',
    searchPlaceholder: 'Search animals, tips, vet help...',
    healthStatus: 'Health Status',
    tagId: 'Tag ID',
    weight: 'Weight',
    vaccinated: 'Vaccinated',
    healthRecords: 'Health Records',
    marketplaceSlogan: 'Connect with buyers and sellers across Tanzania.',
    postItem: 'Post an Item',
    marketInsights: 'Real-time Market Insights',
    sokoMkononi: 'Market in your pocket',
    seller: 'Seller',
    price: 'Price',
    location: 'Location',
    aiVetTitle: 'AI Veterinary Assistant',
    aiVetSlogan: 'First aid for your livestock.',
    describeSymptoms: 'Describe symptoms (e.g. My cow has a cough)...',
    disclaimer: 'This AI provides general guidance. Always consult a certified veterinarian.',
    analyzing: 'Analyzing symptoms...',
    vetInitial: 'Hello! I am your AI Vet. What is the issue with your animal today?',
    vaccination: 'Vaccination',
    marketIndex: 'Market Index Arusha',
  },
  sw: {
    dashboard: 'Nyumbani',
    livestock: 'Mifugo',
    vet: 'Daktari AI',
    marketplace: 'Sokoni',
    community: 'Jamii',
    welcome: 'Karibu, Mfugaji!',
    slogan: 'Mfugaji bora ni yule mwenye taarifa sahihi.',
    totalHerd: 'Mifugo Yote',
    healthAlerts: 'Arifa za Afya',
    marketTrends: 'Mwenendo wa Soko',
    nextTask: 'Kazi Ijay0',
    recentHerd: 'Mifugo ya Karibuni',
    viewAll: 'Ona Zote',
    localMarket: 'Soko la Karibu',
    addLivestock: 'Ongeza Mifugo',
    searchPlaceholder: 'Tafuta mifugo, vidokezo, daktari...',
    healthStatus: 'Hali ya Afya',
    tagId: 'Namba ya Utambulisho',
    weight: 'Uzito',
    vaccinated: 'Iliyochanjwa',
    healthRecords: 'Kumbukumbu za Afya',
    marketplaceSlogan: 'Ungana na wanunuzi na wauzaji kote Tanzania.',
    postItem: 'Weka Bidhaa',
    marketInsights: 'Taarifa za Soko kwa Wakati',
    sokoMkononi: 'Soko mkononi mwako',
    seller: 'Muuzaji',
    price: 'Bei',
    location: 'Mahali',
    aiVetTitle: 'Msaidizi wa Daktari wa AI',
    aiVetSlogan: 'Huduma ya kwanza kwa mifugo yako.',
    describeSymptoms: "Eleza dalili (mfano: Ng\'ombe wangu anakohoa)...",
    disclaimer: 'AI hii inatoa mwongozo mkuu. Pata ushauri wa daktari aliyeidhinishwa kila wakati.',
    analyzing: 'Anachambua dalili...',
    vetInitial: 'Hujambo! Mimi ni daktari wako wa AI. Je, mnyama wako ana shida gani leo?',
    vaccination: 'Chanjo',
    marketIndex: 'Kielelezo cha Soko Arusha',
  }
};
