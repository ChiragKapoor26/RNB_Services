import {
  Briefcase,
  Building2,
  Car,
  CarTaxiFront,
  Coins,
  Download,
  Flower2,
  Hammer,
  HardHat,
  Handshake,
  HeartPulse,
  KeyRound,
  Leaf,
  MapPin,
  Motorbike,
  Package,
  PartyPopper,
  Scissors,
  Search,
  Plane,
  ShieldCheck,
  Ship,
  ShoppingBasket,
  ShoppingCart,
  Truck,
  User,
  Utensils,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { IconName } from '@/data/types'

const icons: Record<IconName, LucideIcon> = {
  hardhat: HardHat,
  briefcase: Briefcase,
  'heart-pulse': HeartPulse,
  hammer: Hammer,
  party: PartyPopper,
  building: Building2,
  wrench: Wrench,
  utensils: Utensils,
  car: Car,
  motorbike: Motorbike,
  key: KeyRound,
  taxi: CarTaxiFront,
  basket: ShoppingBasket,
  user: User,
  cart: ShoppingCart,
  parcel: Package,
  truck: Truck,
  ship: Ship,
  plane: Plane,
  flower: Flower2,
  leaf: Leaf,
  scissors: Scissors,
  'map-pin': MapPin,
  shield: ShieldCheck,
  coins: Coins,
  zap: Zap,
  handshake: Handshake,
  download: Download,
  search: Search,
}

export function Icon({
  name,
  className,
  size = 24,
  strokeWidth = 1.75,
}: {
  name: IconName
  className?: string
  size?: number
  strokeWidth?: number
}) {
  const Cmp = icons[name]
  return <Cmp className={className} size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />
}
