import {
  Backpack,
  BookOpen,
  CreditCard,
  CupSoda,
  Glasses,
  KeyRound,
  Package,
  Shirt,
  Smartphone,
} from 'lucide-react';

const ICON_MAP = {
  Electronics: Smartphone,
  'ID & Cards': CreditCard,
  Keys: KeyRound,
  Bottles: CupSoda,
  Bags: Backpack,
  Books: BookOpen,
  Clothing: Shirt,
  Accessories: Glasses,
  Other: Package,
};

export default function CategoryIcon({ category, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[category] || Package;
  return <Icon className={className} />;
}
