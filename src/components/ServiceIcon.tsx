import React from 'react';
import {
  Boxes,
  BriefcaseBusiness,
  GraduationCap,
  Layers,
  Palette,
  PenTool,
  Shirt,
  Sparkles,
  Tag,
  Ticket,
  Trophy,
  Zap } from
'lucide-react';

const MAP: Record<string, React.ElementType> = {
  briefcase: BriefcaseBusiness,
  ticket: Ticket,
  graduation: GraduationCap,
  trophy: Trophy,
  shirt: Shirt,
  palette: Palette,
  boxes: Boxes,
  layers: Layers,
  sparkles: Sparkles,
  tag: Tag,
  zap: Zap,
  pen: PenTool
};

export function ServiceIcon({ name, className = 'h-5 w-5' }: {name: string;className?: string;}) {
  const Icon = MAP[name] ?? Shirt;
  return <Icon className={className} aria-hidden="true" />;
}