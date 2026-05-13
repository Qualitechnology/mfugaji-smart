export type AnimalType = 'Cattle' | 'Goat' | 'Sheep' | 'Poultry' | 'Pig';

export interface Animal {
  id: string;
  tagId: string;
  name: string;
  type: AnimalType;
  breed: string;
  birthDate: string;
  gender: 'Male' | 'Female';
  weight: number;
  healthStatus: 'Healthy' | 'Sick' | 'Recovering';
  lastVaccination?: string;
  image?: string;
}

export interface HealthRecord {
  id: string;
  animalId: string;
  date: string;
  condition: string;
  treatment: string;
  vetName?: string;
  cost: number;
}

export interface MarketListing {
  id: string;
  title: string;
  price: number;
  location: string;
  type: AnimalType | 'Feed' | 'Product';
  sellerName: string;
  description: string;
  imageUrl?: string;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
