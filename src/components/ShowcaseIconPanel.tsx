import type { ComponentType } from 'react';
import {
  Activity,
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck,
  CalendarClock,
  Cloud,
  Code2,
  Compass,
  ConciergeBell,
  Cpu,
  CreditCard,
  Database,
  Dumbbell,
  Globe,
  HeartPulse,
  Landmark,
  Layers,
  MapPin,
  Palette,
  Plane,
  ShoppingBag,
  Stethoscope,
  Terminal,
  TrendingUp,
  UtensilsCrossed,
  Workflow,
} from 'lucide-react';

export type ShowcaseVisualId =
  | 'healthcare'
  | 'hospitality'
  | 'travel-hospitality'
  | 'retail'
  | 'smb'
  | 'professional-services'
  | 'custom-software'
  | 'tpl-saas-cloud'
  | 'tpl-luxury-retail'
  | 'tpl-clinic-portal'
  | 'tpl-fintech-terminal'
  | 'tpl-hospitality-dining'
  | 'tpl-architecture-studio'
  | 'tpl-ai-developer'
  | 'tpl-real-estate'
  | 'tpl-fitness-club'
  | 'tpl-creative-agency';

interface IconThemeConfig {
  PrimaryIcon: ComponentType<{ className?: string; strokeWidth?: number }>;
  SecondaryIcon: ComponentType<{ className?: string; strokeWidth?: number }>;
  stageGradientClass: string;
  ambientGlowClass: string;
  emblemBoxClass: string;
  primaryIconClass: string;
  secondaryBadgeClass: string;
  secondaryIconClass: string;
  label: string;
}

const VISUAL_MAP: Record<ShowcaseVisualId, IconThemeConfig> = {
  healthcare: {
    PrimaryIcon: HeartPulse,
    SecondaryIcon: CalendarCheck,
    stageGradientClass:
      'bg-gradient-to-br from-[#EEF5FF] via-[#F7F9FF] to-[#EEF1FF] dark:from-[#091326] dark:via-[#0B1120] dark:to-[#0E1024]',
    ambientGlowClass:
      'from-[#168BFF]/22 via-[#4338CA]/12 to-transparent dark:from-[#38BDF8]/24 dark:via-[#7C3AED]/16 dark:to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/25 dark:border-[#38BDF8]/30 bg-white/88 dark:bg-[#0D162B]/85 shadow-[0_14px_34px_rgba(10,36,99,0.12)] dark:shadow-[0_14px_38px_rgba(56,189,248,0.18)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#168BFF]/30 dark:border-[#38BDF8]/35 bg-[#F5F9FF] dark:bg-[#101C36]',
    secondaryIconClass: 'text-[#0958D9] dark:text-[#93C5FD]',
    label: 'Healthcare & Dental Clinics Digital Systems',
  },
  hospitality: {
    PrimaryIcon: UtensilsCrossed,
    SecondaryIcon: CalendarCheck,
    stageGradientClass:
      'bg-gradient-to-br from-[#F5F2FF] via-[#F9F7FF] to-[#EDF4FF] dark:from-[#140E26] dark:via-[#0D0B1A] dark:to-[#0B1224]',
    ambientGlowClass:
      'from-[#7C3AED]/20 via-[#168BFF]/10 to-transparent dark:from-[#A78BFA]/26 dark:via-[#38BDF8]/12 to-transparent',
    emblemBoxClass:
      'border-[#7C3AED]/25 dark:border-[#A78BFA]/30 bg-white/88 dark:bg-[#16102B]/85 shadow-[0_14px_34px_rgba(91,33,182,0.12)] dark:shadow-[0_14px_38px_rgba(167,139,250,0.2)]',
    primaryIconClass: 'text-[#5B21B6] dark:text-[#C084FC]',
    secondaryBadgeClass:
      'border-[#7C3AED]/30 dark:border-[#A78BFA]/35 bg-[#F7F4FF] dark:bg-[#1D1438]',
    secondaryIconClass: 'text-[#6D28D9] dark:text-[#A78BFA]',
    label: 'Restaurants, Cafés & Bakeries Digital Systems',
  },
  'travel-hospitality': {
    PrimaryIcon: Plane,
    SecondaryIcon: ConciergeBell,
    stageGradientClass:
      'bg-gradient-to-br from-[#ECF6FF] via-[#F4F8FF] to-[#EEF2FF] dark:from-[#081529] dark:via-[#0B1122] dark:to-[#110E28]',
    ambientGlowClass:
      'from-[#168BFF]/22 via-[#7C3AED]/14 to-transparent dark:from-[#38BDF8]/24 dark:via-[#A78BFA]/18 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/28 dark:border-[#38BDF8]/32 bg-white/88 dark:bg-[#0D172E]/85 shadow-[0_14px_34px_rgba(9,88,217,0.13)] dark:shadow-[0_14px_38px_rgba(56,189,248,0.2)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#7C3AED]/28 dark:border-[#A78BFA]/35 bg-[#F4F3FF] dark:bg-[#161336]',
    secondaryIconClass: 'text-[#5B21B6] dark:text-[#C084FC]',
    label: 'Travel & Hospitality Booking Systems',
  },
  retail: {
    PrimaryIcon: ShoppingBag,
    SecondaryIcon: CreditCard,
    stageGradientClass:
      'bg-gradient-to-br from-[#EDF5FF] via-[#F4F8FF] to-[#F3F0FF] dark:from-[#091429] dark:via-[#0A0F1F] dark:to-[#120F26]',
    ambientGlowClass:
      'from-[#0958D9]/20 via-[#6D28D9]/12 to-transparent dark:from-[#168BFF]/26 dark:via-[#A78BFA]/16 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/30 dark:border-[#60A5FA]/32 bg-white/88 dark:bg-[#0C152B]/85 shadow-[0_14px_34px_rgba(9,88,217,0.12)] dark:shadow-[0_14px_38px_rgba(22,139,255,0.2)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#60A5FA]',
    secondaryBadgeClass:
      'border-[#4C1D95]/25 dark:border-[#A78BFA]/35 bg-[#F4F6FF] dark:bg-[#131836]',
    secondaryIconClass: 'text-[#4C1D95] dark:text-[#C4B5FD]',
    label: 'Retail & E-Commerce Platforms',
  },
  smb: {
    PrimaryIcon: Workflow,
    SecondaryIcon: TrendingUp,
    stageGradientClass:
      'bg-gradient-to-br from-[#EEF3FF] via-[#F5F4FF] to-[#EFF6FF] dark:from-[#0C1226] dark:via-[#100E24] dark:to-[#080E1C]',
    ambientGlowClass:
      'from-[#0A2463]/18 via-[#7C3AED]/14 to-transparent dark:from-[#60A5FA]/22 dark:via-[#C084FC]/18 to-transparent',
    emblemBoxClass:
      'border-[#5B21B6]/25 dark:border-[#818CF8]/32 bg-white/88 dark:bg-[#10142B]/85 shadow-[0_14px_34px_rgba(76,29,149,0.12)] dark:shadow-[0_14px_38px_rgba(129,140,248,0.2)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#93C5FD]',
    secondaryBadgeClass:
      'border-[#6D28D9]/30 dark:border-[#C084FC]/35 bg-[#F5F3FF] dark:bg-[#191538]',
    secondaryIconClass: 'text-[#6D28D9] dark:text-[#C084FC]',
    label: 'Small & Medium Business Digital Systems',
  },
  'professional-services': {
    PrimaryIcon: Briefcase,
    SecondaryIcon: Landmark,
    stageGradientClass:
      'bg-gradient-to-br from-[#F0F4FF] via-[#F6F7FB] to-[#F3F0FF] dark:from-[#0A1324] dark:via-[#0C0F1C] dark:to-[#130E24]',
    ambientGlowClass:
      'from-[#0A2463]/18 via-[#5B21B6]/14 to-transparent dark:from-[#60A5FA]/22 dark:via-[#A78BFA]/16 to-transparent',
    emblemBoxClass:
      'border-[#0A2463]/22 dark:border-[#60A5FA]/32 bg-white/88 dark:bg-[#0D152B]/85 shadow-[0_14px_34px_rgba(10,36,99,0.12)] dark:shadow-[0_14px_38px_rgba(96,165,250,0.2)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#93C5FD]',
    secondaryBadgeClass:
      'border-[#5B21B6]/25 dark:border-[#A78BFA]/35 bg-[#F5F3FF] dark:bg-[#171336]',
    secondaryIconClass: 'text-[#5B21B6] dark:text-[#C084FC]',
    label: 'Professional Services Portals & Software',
  },
  'custom-software': {
    PrimaryIcon: Cpu,
    SecondaryIcon: Database,
    stageGradientClass:
      'bg-gradient-to-br from-[#ECF5FF] via-[#F4F6FF] to-[#F2F0FF] dark:from-[#081327] dark:via-[#0A0F20] dark:to-[#120D28]',
    ambientGlowClass:
      'from-[#168BFF]/22 via-[#7C3AED]/16 to-transparent dark:from-[#38BDF8]/24 dark:via-[#A78BFA]/18 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/28 dark:border-[#60A5FA]/34 bg-white/88 dark:bg-[#0D152B]/85 shadow-[0_14px_34px_rgba(1,79,161,0.14)] dark:shadow-[0_14px_38px_rgba(56,189,248,0.22)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#6D28D9]/28 dark:border-[#C084FC]/35 bg-[#F5F2FF] dark:bg-[#171236]',
    secondaryIconClass: 'text-[#6D28D9] dark:text-[#C084FC]',
    label: 'Custom Business Software & CRM Systems',
  },
  'tpl-saas-cloud': {
    PrimaryIcon: Cloud,
    SecondaryIcon: Code2,
    stageGradientClass:
      'bg-gradient-to-br from-[#EDF5FF] via-[#F6F8FF] to-[#EEF1FF] dark:from-[#081428] dark:via-[#0A1020] dark:to-[#100E26]',
    ambientGlowClass:
      'from-[#168BFF]/22 via-[#4338CA]/12 to-transparent dark:from-[#38BDF8]/25 dark:via-[#818CF8]/18 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/28 dark:border-[#38BDF8]/32 bg-white/88 dark:bg-[#0D162D]/85 shadow-[0_14px_34px_rgba(1,79,161,0.13)] dark:shadow-[0_14px_38px_rgba(56,189,248,0.22)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#4338CA]/25 dark:border-[#A78BFA]/35 bg-[#F3F6FF] dark:bg-[#131936]',
    secondaryIconClass: 'text-[#4C1D95] dark:text-[#A78BFA]',
    label: 'SaaS & Cloud Platform Preview',
  },
  'tpl-luxury-retail': {
    PrimaryIcon: ShoppingBag,
    SecondaryIcon: CreditCard,
    stageGradientClass:
      'bg-gradient-to-br from-[#F4F1FF] via-[#F8F6FF] to-[#EDF5FF] dark:from-[#120E28] dark:via-[#0D0B1E] dark:to-[#091426]',
    ambientGlowClass:
      'from-[#5B21B6]/20 via-[#168BFF]/12 to-transparent dark:from-[#A78BFA]/26 dark:via-[#60A5FA]/16 to-transparent',
    emblemBoxClass:
      'border-[#7C3AED]/28 dark:border-[#A78BFA]/32 bg-white/88 dark:bg-[#14102E]/85 shadow-[0_14px_34px_rgba(91,33,182,0.13)] dark:shadow-[0_14px_38px_rgba(167,139,250,0.22)]',
    primaryIconClass: 'text-[#5B21B6] dark:text-[#C084FC]',
    secondaryBadgeClass:
      'border-[#0958D9]/25 dark:border-[#60A5FA]/35 bg-[#F3F6FF] dark:bg-[#121836]',
    secondaryIconClass: 'text-[#0958D9] dark:text-[#60A5FA]',
    label: 'Retail Storefront Preview',
  },
  'tpl-clinic-portal': {
    PrimaryIcon: Stethoscope,
    SecondaryIcon: CalendarClock,
    stageGradientClass:
      'bg-gradient-to-br from-[#EDF6FF] via-[#F4F8FF] to-[#EEF2FF] dark:from-[#081529] dark:via-[#091021] dark:to-[#0F1228]',
    ambientGlowClass:
      'from-[#014FA1]/20 via-[#4338CA]/12 to-transparent dark:from-[#38BDF8]/25 dark:via-[#818CF8]/16 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/28 dark:border-[#38BDF8]/32 bg-white/88 dark:bg-[#0C172E]/85 shadow-[0_14px_34px_rgba(1,79,161,0.13)] dark:shadow-[0_14px_38px_rgba(56,189,248,0.2)]',
    primaryIconClass: 'text-[#014FA1] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#4338CA]/25 dark:border-[#A78BFA]/35 bg-[#F2F6FF] dark:bg-[#121B38]',
    secondaryIconClass: 'text-[#4338CA] dark:text-[#A78BFA]',
    label: 'Healthcare & Clinic Portal Preview',
  },
  'tpl-fintech-terminal': {
    PrimaryIcon: Landmark,
    SecondaryIcon: BarChart3,
    stageGradientClass:
      'bg-gradient-to-br from-[#EEF3FF] via-[#F4F6FF] to-[#F3F0FF] dark:from-[#091224] dark:via-[#0A0E1C] dark:to-[#130E26]',
    ambientGlowClass:
      'from-[#0A2463]/20 via-[#6D28D9]/14 to-transparent dark:from-[#60A5FA]/24 dark:via-[#A78BFA]/18 to-transparent',
    emblemBoxClass:
      'border-[#0A2463]/22 dark:border-[#60A5FA]/32 bg-white/88 dark:bg-[#0C152B]/85 shadow-[0_14px_34px_rgba(10,36,99,0.14)] dark:shadow-[0_14px_38px_rgba(96,165,250,0.2)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#93C5FD]',
    secondaryBadgeClass:
      'border-[#5B21B6]/25 dark:border-[#C084FC]/35 bg-[#F4F2FF] dark:bg-[#161336]',
    secondaryIconClass: 'text-[#5B21B6] dark:text-[#C084FC]',
    label: 'Wealth Advisory Dashboard Preview',
  },
  'tpl-hospitality-dining': {
    PrimaryIcon: UtensilsCrossed,
    SecondaryIcon: ConciergeBell,
    stageGradientClass:
      'bg-gradient-to-br from-[#F6F2FF] via-[#F8F6FF] to-[#EEF4FF] dark:from-[#150E28] dark:via-[#0E0B1C] dark:to-[#0A1324]',
    ambientGlowClass:
      'from-[#7C3AED]/22 via-[#0958D9]/12 to-transparent dark:from-[#C084FC]/26 dark:via-[#60A5FA]/14 to-transparent',
    emblemBoxClass:
      'border-[#7C3AED]/26 dark:border-[#C084FC]/32 bg-white/88 dark:bg-[#17112E]/85 shadow-[0_14px_34px_rgba(91,33,182,0.13)] dark:shadow-[0_14px_38px_rgba(192,132,252,0.22)]',
    primaryIconClass: 'text-[#6D28D9] dark:text-[#C084FC]',
    secondaryBadgeClass:
      'border-[#168BFF]/28 dark:border-[#60A5FA]/35 bg-[#F2F7FF] dark:bg-[#121A36]',
    secondaryIconClass: 'text-[#0958D9] dark:text-[#93C5FD]',
    label: 'Hospitality & Dining Website Preview',
  },
  'tpl-architecture-studio': {
    PrimaryIcon: Compass,
    SecondaryIcon: Layers,
    stageGradientClass:
      'bg-gradient-to-br from-[#EEF4FF] via-[#F5F7FA] to-[#F2F0FF] dark:from-[#0B1224] dark:via-[#0B0D16] dark:to-[#120F24]',
    ambientGlowClass:
      'from-[#014FA1]/18 via-[#5B21B6]/14 to-transparent dark:from-[#60A5FA]/22 dark:via-[#A78BFA]/18 to-transparent',
    emblemBoxClass:
      'border-[#014FA1]/25 dark:border-[#93C5FD]/30 bg-white/88 dark:bg-[#0D1426]/85 shadow-[0_14px_34px_rgba(1,79,161,0.12)] dark:shadow-[0_14px_38px_rgba(147,197,253,0.18)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#E2E8F0]',
    secondaryBadgeClass:
      'border-[#5B21B6]/25 dark:border-[#A78BFA]/35 bg-[#F4F3FF] dark:bg-[#161433]',
    secondaryIconClass: 'text-[#5B21B6] dark:text-[#A78BFA]',
    label: 'Architecture Portfolio Preview',
  },
  'tpl-ai-developer': {
    PrimaryIcon: Terminal,
    SecondaryIcon: Cpu,
    stageGradientClass:
      'bg-gradient-to-br from-[#ECF5FF] via-[#F2F6FF] to-[#F4F0FF] dark:from-[#071429] dark:via-[#090F20] dark:to-[#130D29]',
    ambientGlowClass:
      'from-[#168BFF]/24 via-[#7C3AED]/16 to-transparent dark:from-[#168BFF]/28 dark:via-[#A78BFA]/20 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/30 dark:border-[#168BFF]/38 bg-white/88 dark:bg-[#0B152C]/85 shadow-[0_14px_34px_rgba(22,139,255,0.14)] dark:shadow-[0_14px_38px_rgba(22,139,255,0.24)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#38BDF8]',
    secondaryBadgeClass:
      'border-[#7C3AED]/30 dark:border-[#C084FC]/35 bg-[#F5F2FF] dark:bg-[#171236]',
    secondaryIconClass: 'text-[#6D28D9] dark:text-[#C084FC]',
    label: 'Automation & Custom Software Preview',
  },
  'tpl-real-estate': {
    PrimaryIcon: Building2,
    SecondaryIcon: MapPin,
    stageGradientClass:
      'bg-gradient-to-br from-[#F0F5FF] via-[#F7F8FC] to-[#F3F0FF] dark:from-[#0A1324] dark:via-[#0B0F1B] dark:to-[#130E24]',
    ambientGlowClass:
      'from-[#0A2463]/20 via-[#7C3AED]/12 to-transparent dark:from-[#60A5FA]/24 dark:via-[#A78BFA]/16 to-transparent',
    emblemBoxClass:
      'border-[#0958D9]/25 dark:border-[#60A5FA]/32 bg-white/88 dark:bg-[#0D162B]/85 shadow-[0_14px_34px_rgba(10,36,99,0.12)] dark:shadow-[0_14px_38px_rgba(96,165,250,0.2)]',
    primaryIconClass: 'text-[#0A2463] dark:text-[#60A5FA]',
    secondaryBadgeClass:
      'border-[#5B21B6]/28 dark:border-[#A78BFA]/35 bg-[#F5F3FF] dark:bg-[#171336]',
    secondaryIconClass: 'text-[#5B21B6] dark:text-[#A78BFA]',
    label: 'Hospitality & Stays Showcase Preview',
  },
  'tpl-fitness-club': {
    PrimaryIcon: Dumbbell,
    SecondaryIcon: Activity,
    stageGradientClass:
      'bg-gradient-to-br from-[#EEF4FF] via-[#F4F3FF] to-[#F7F2FF] dark:from-[#091328] dark:via-[#100E24] dark:to-[#170E2B]',
    ambientGlowClass:
      'from-[#168BFF]/22 via-[#6D28D9]/16 to-transparent dark:from-[#38BDF8]/24 dark:via-[#C084FC]/20 to-transparent',
    emblemBoxClass:
      'border-[#6D28D9]/26 dark:border-[#A78BFA]/34 bg-white/88 dark:bg-[#12122E]/85 shadow-[0_14px_34px_rgba(109,40,217,0.13)] dark:shadow-[0_14px_38px_rgba(167,139,250,0.22)]',
    primaryIconClass: 'text-[#4C1D95] dark:text-[#C084FC]',
    secondaryBadgeClass:
      'border-[#168BFF]/28 dark:border-[#38BDF8]/35 bg-[#EFF6FF] dark:bg-[#0F1B36]',
    secondaryIconClass: 'text-[#0958D9] dark:text-[#38BDF8]',
    label: 'Service Business Timetable Preview',
  },
  'tpl-creative-agency': {
    PrimaryIcon: Globe,
    SecondaryIcon: Palette,
    stageGradientClass:
      'bg-gradient-to-br from-[#EDF5FF] via-[#F5F5FF] to-[#F4F0FF] dark:from-[#091429] dark:via-[#0C0F22] dark:to-[#150E29]',
    ambientGlowClass:
      'from-[#0958D9]/22 via-[#7C3AED]/16 to-transparent dark:from-[#60A5FA]/26 dark:via-[#C084FC]/20 to-transparent',
    emblemBoxClass:
      'border-[#168BFF]/28 dark:border-[#60A5FA]/34 bg-white/88 dark:bg-[#0E152E]/85 shadow-[0_14px_34px_rgba(9,88,217,0.14)] dark:shadow-[0_14px_38px_rgba(96,165,250,0.22)]',
    primaryIconClass: 'text-[#0958D9] dark:text-[#60A5FA]',
    secondaryBadgeClass:
      'border-[#7C3AED]/28 dark:border-[#C084FC]/35 bg-[#F6F3FF] dark:bg-[#181236]',
    secondaryIconClass: 'text-[#7C3AED] dark:text-[#C084FC]',
    label: 'Digital Brand Website Preview',
  },
};

const FALLBACK_CONFIG: IconThemeConfig = {
  PrimaryIcon: Building2,
  SecondaryIcon: Layers,
  stageGradientClass:
    'bg-gradient-to-br from-[#EEF4FF] to-[#F5F3FF] dark:from-[#0A1224] dark:to-[#130E24]',
  ambientGlowClass:
    'from-[#168BFF]/20 to-transparent dark:from-[#60A5FA]/20 to-transparent',
  emblemBoxClass:
    'border-[#168BFF]/25 dark:border-[#60A5FA]/30 bg-white/90 dark:bg-[#0D152B]/85',
  primaryIconClass: 'text-[#0A2463] dark:text-[#60A5FA]',
  secondaryBadgeClass:
    'border-[#7C3AED]/25 dark:border-[#A78BFA]/30 bg-[#F5F3FF] dark:bg-[#171333]',
  secondaryIconClass: 'text-[#6D28D9] dark:text-[#A78BFA]',
  label: 'Digital Platform',
};

interface ShowcaseIconPanelProps {
  id: string;
  size?: 'card' | 'modal';
}

export function ShowcaseIconPanel({ id, size = 'card' }: ShowcaseIconPanelProps) {
  const cfg = VISUAL_MAP[id as ShowcaseVisualId] ?? FALLBACK_CONFIG;
  const { PrimaryIcon, SecondaryIcon } = cfg;
  const isModal = size === 'modal';

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center overflow-hidden ${cfg.stageGradientClass}`}
      aria-label={cfg.label}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(22, 139, 255, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.08) 1px, transparent 1px)',
          backgroundSize: isModal ? '36px 36px' : '28px 28px',
        }}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute w-56 h-56 rounded-full bg-radial ${cfg.ambientGlowClass} transition-transform duration-500 ease-out group-hover:scale-110`}
      />

      <div className="relative flex items-center justify-center">
        <div
          className={`relative flex items-center justify-center rounded-2xl border transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
            isModal ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-20 h-20'
          } ${cfg.emblemBoxClass}`}
        >
          <PrimaryIcon
            className={`${isModal ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-9 h-9'} ${cfg.primaryIconClass} transition-colors duration-300`}
            strokeWidth={1.5}
          />
        </div>

        <div
          className={`absolute -bottom-2.5 -right-2.5 flex items-center justify-center rounded-xl border shadow-sm transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
            isModal ? 'w-10 h-10' : 'w-9 h-9'
          } ${cfg.secondaryBadgeClass}`}
        >
          <SecondaryIcon
            className={`${isModal ? 'w-4.5 h-4.5' : 'w-4 h-4'} ${cfg.secondaryIconClass} transition-colors duration-300`}
            strokeWidth={1.7}
          />
        </div>
      </div>
    </div>
  );
}
