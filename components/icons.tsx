import {
  Home,
  Car,
  ChefHat,
  HeartPulse,
  Users,
  Flower2,
  BookUser,
  FileText,
  Award,
  Stethoscope,
  Fingerprint,
    CreditCard,
  ShieldCheck,
  HeartHandshake,
  Eye,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const JOB_ICONS: Record<string, LucideIcon> = {
  home: Home,
  car: Car,
  chef: ChefHat,
  nurse: HeartPulse,
  care: Users,
  garden: Flower2,
};

export const REQUIREMENT_ICONS: Record<string, LucideIcon> = {
  passport: BookUser,
  visa: FileText,
  coc: Award,
  medical: Stethoscope,
  biometric: Fingerprint,
  id:   CreditCard,
};

export const VALUE_ICONS: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  heart: HeartHandshake,
  eye: Eye,
  zap: Zap,
};
