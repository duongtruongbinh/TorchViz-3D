import {
  BookOpen,
  Bot,
  BrainCircuit,
  Calculator,
  Code2,
  Cpu,
  Eye,
  GraduationCap,
  ListChecks,
  MessageSquareText,
  Network,
  RefreshCw,
  Route,
  ServerCog,
  ShieldCheck,
  Dna,
  FolderKanban,
  Eraser,
  Microscope,
  type LucideIcon,
} from 'lucide-react';

import type { LearningDomainId } from '../../core/learning/types';

export const DOMAIN_ICONS: Record<LearningDomainId, LucideIcon> = {
  'programming-foundation': Code2,
  'linear-algebra': Calculator,
  fundamentals: BookOpen,
  'deep-learning': BrainCircuit,
  cv: Eye,
  nlp: MessageSquareText,
  'llm-ai-engineering': Cpu,
  'continual-learning-llm': RefreshCw,
  'llm-unlearning': Eraser,
  'llm-mechanistic-interpretability': Microscope,
  jev: ListChecks,
  'mlops-llmops-production-systems': ServerCog,
  aiops: ServerCog,
  'ai-system-design': Network,
  'ai-ethics-safety-governance': ShieldCheck,
  'reinforcement-learning': Route,
  'robot-learning': Bot,
  'evolutionary-algorithms': Dna,
  'research-papers': GraduationCap,
  'ai-projects': FolderKanban,
};

export const DOMAIN_CARD_PALETTES: Record<LearningDomainId, {
  visual: string;
  glow: string;
  icon: string;
  accent: string;
}> = {
  'programming-foundation': {
    visual: 'bg-[#CDD0E5]',
    glow: 'bg-[#FFFFFF]/45',
    icon: 'bg-[#F5F4FF] text-[#454A75]',
    accent: 'bg-[#777EAF]',
  },
  'linear-algebra': {
    visual: 'bg-[#9BC9BB]',
    glow: 'bg-[#E8FFF5]/38',
    icon: 'bg-[#E8FFF7] text-[#245E52]',
    accent: 'bg-[#3E8978]',
  },
  fundamentals: {
    visual: 'bg-[#F0C9B5]',
    glow: 'bg-[#FFF1E9]/45',
    icon: 'bg-[#FFF3EC] text-[#8A5138]',
    accent: 'bg-[#C77655]',
  },
  'deep-learning': {
    visual: 'bg-[#B9CBE8]',
    glow: 'bg-[#EDF4FF]/42',
    icon: 'bg-[#EEF5FF] text-[#315D91]',
    accent: 'bg-[#5685BD]',
  },
  cv: {
    visual: 'bg-[#DAB9D3]',
    glow: 'bg-[#FFF0FC]/40',
    icon: 'bg-[#FFF0FB] text-[#7D476F]',
    accent: 'bg-[#AE6A9E]',
  },
  nlp: {
    visual: 'bg-[#F2D391]',
    glow: 'bg-[#FFF5D6]/48',
    icon: 'bg-[#FFF7DF] text-[#7B5B1E]',
    accent: 'bg-[#C79632]',
  },
  'llm-ai-engineering': {
    visual: 'bg-[#AABBD8]',
    glow: 'bg-[#EFF5FF]/38',
    icon: 'bg-[#EFF4FF] text-[#3C5680]',
    accent: 'bg-[#607CA8]',
  },
  'continual-learning-llm': {
    visual: 'bg-[#B4C6E7]',
    glow: 'bg-[#F0F4FF]/40',
    icon: 'bg-[#EFF4FF] text-[#3B5480]',
    accent: 'bg-[#5B78A8]',
  },
  'llm-unlearning': {
    visual: 'bg-[#C8C2DE]',
    glow: 'bg-[#F6F2FF]/42',
    icon: 'bg-[#F7F3FF] text-[#55437E]',
    accent: 'bg-[#7660A6]',
  },
  'llm-mechanistic-interpretability': {
    visual: 'bg-[#B5CDDC]',
    glow: 'bg-[#EFF8FD]/42',
    icon: 'bg-[#EEF7FC] text-[#2F5D78]',
    accent: 'bg-[#4F86A6]',
  },
  jev: {
    visual: 'bg-[#E3CFAE]',
    glow: 'bg-[#FFF8EA]/42',
    icon: 'bg-[#FFF8EC] text-[#7A5520]',
    accent: 'bg-[#B58640]',
  },
  'mlops-llmops-production-systems': {
    visual: 'bg-[#A7C8CF]',
    glow: 'bg-[#E9FCFF]/38',
    icon: 'bg-[#ECFBFD] text-[#32636C]',
    accent: 'bg-[#4F8A94]',
  },
  aiops: {
    visual: 'bg-[#A7C8CF]',
    glow: 'bg-[#E9FCFF]/38',
    icon: 'bg-[#ECFBFD] text-[#32636C]',
    accent: 'bg-[#4F8A94]',
  },
  'ai-system-design': {
    visual: 'bg-[#C3B8DF]',
    glow: 'bg-[#F5F0FF]/42',
    icon: 'bg-[#F5F0FF] text-[#62518C]',
    accent: 'bg-[#8670B5]',
  },
  'ai-ethics-safety-governance': {
    visual: 'bg-[#B7D8C2]',
    glow: 'bg-[#EDFFF3]/42',
    icon: 'bg-[#EDFFF3] text-[#3E7050]',
    accent: 'bg-[#609770]',
  },
  'reinforcement-learning': {
    visual: 'bg-[#E4B9A8]',
    glow: 'bg-[#FFF0EA]/42',
    icon: 'bg-[#FFF0EA] text-[#86513C]',
    accent: 'bg-[#B96F52]',
  },
  'robot-learning': {
    visual: 'bg-[#B8C4C8]',
    glow: 'bg-[#F1FAFC]/38',
    icon: 'bg-[#F1FAFC] text-[#49636B]',
    accent: 'bg-[#6D8991]',
  },
  'evolutionary-algorithms': {
    visual: 'bg-[#B4D6C1]',
    glow: 'bg-[#EBF7F0]/42',
    icon: 'bg-[#EEF8F2] text-[#2C5E40]',
    accent: 'bg-[#4B8B64]',
  },
  'research-papers': {
    visual: 'bg-[#C2D1E8]',
    glow: 'bg-[#F0F5FF]/42',
    icon: 'bg-[#F0F5FF] text-[#34527D]',
    accent: 'bg-[#5376A8]',
  },
  'ai-projects': {
    visual: 'bg-[#9DC7C8]',
    glow: 'bg-[#E6F8F9]/40',
    icon: 'bg-[#EBF9FA] text-[#1E5D63]',
    accent: 'bg-[#35858E]',
  },
};

const DEFAULT_PALETTE = {
  visual: 'bg-[#A7C8CF]',
  glow: 'bg-[#E9FCFF]/38',
  icon: 'bg-[#ECFBFD] text-[#32636C]',
  accent: 'bg-[#4F8A94]',
};

export function getDomainCardPalette(domainId: string) {
  return DOMAIN_CARD_PALETTES[domainId as LearningDomainId] ?? DEFAULT_PALETTE;
}

export function getDomainIcon(domainId: string): LucideIcon {
  return DOMAIN_ICONS[domainId as LearningDomainId] ?? BookOpen;
}

