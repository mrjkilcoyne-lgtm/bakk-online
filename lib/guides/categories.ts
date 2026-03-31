import { GuideCategory } from '@/types/database'

export const GUIDE_CATEGORIES: GuideCategory[] = [
  { name: 'Banking & Credit', icon: 'Banknote', description: 'Opening accounts, building credit history, transferring money' },
  { name: 'Healthcare', icon: 'Heart', description: 'NHS registration, GP signup, dental, prescriptions' },
  { name: 'Housing', icon: 'Home', description: 'Renting without a guarantor, deposit schemes, council tax' },
  { name: 'Transport', icon: 'Car', description: 'Driving licence exchange, Oyster card, public transport' },
  { name: 'Employment', icon: 'Briefcase', description: 'National Insurance number, right to work, tax codes' },
  { name: 'Schools & Education', icon: 'GraduationCap', description: 'School applications, university recognition, childcare' },
  { name: 'Taxes & NI', icon: 'Receipt', description: 'Tax codes, self-assessment, national insurance contributions' },
  { name: 'Visa & Immigration', icon: 'Stamp', description: 'Visa types, settlement routes, citizenship pathways' },
  { name: 'Utilities & Bills', icon: 'Zap', description: 'Gas, electric, water, broadband, TV licence' },
  { name: 'Mobile & Internet', icon: 'Smartphone', description: 'SIM cards, contracts, best deals for newcomers' },
  { name: 'Culture & Social', icon: 'Music', description: 'Local customs, social norms, making friends, events' },
  { name: 'Veterans & Military', icon: 'Shield', description: 'Service recognition, veteran support, AFPS transfers' },
  { name: 'Professional Accreditation', icon: 'Award', description: 'Qualification recognition, professional body registration' },
  { name: 'Emergency Services', icon: 'Siren', description: '999/111, police, fire, ambulance, non-emergency contacts' },
]
