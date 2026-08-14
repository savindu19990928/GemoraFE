import React from 'react';
import {
  BoxesIcon,
  BriefcaseBusinessIcon,
  GraduationCapIcon,
  LayersIcon,
  PaletteIcon,
  PenToolIcon,
  ShirtIcon,
  SparklesIcon,
  TagIcon,
  TicketIcon,
  TrophyIcon,
  ZapIcon } from
'lucide-react';

const MAP: Record<string, React.ElementType> = {
  briefcase: BriefcaseBusinessIcon,
  ticket: TicketIcon,
  graduation: GraduationCapIcon,
  trophy: TrophyIcon,
  shirt: ShirtIcon,
  palette: PaletteIcon,
  boxes: BoxesIcon,
  layers: LayersIcon,
  sparkles: SparklesIcon,
  tag: TagIcon,
  zap: ZapIcon,
  pen: PenToolIcon
};

export function ServiceIcon({ name, className = 'h-5 w-5' }: {name: string;className?: string;}) {
  const Icon = MAP[name] ?? ShirtIcon;
  return <Icon className={className} aria-hidden="true" />;
}