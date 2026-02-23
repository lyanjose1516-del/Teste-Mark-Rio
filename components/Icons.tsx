import React from 'react';
import { 
  Star, 
  Zap, 
  CheckCircle, 
  Shield, 
  Users, 
  Layout, 
  Smartphone, 
  Globe, 
  Rocket, 
  Heart,
  MessageCircle,
  Mail,
  ArrowRight
} from 'lucide-react';

export const IconMap: Record<string, React.ElementType> = {
  star: Star,
  zap: Zap,
  check: CheckCircle,
  shield: Shield,
  users: Users,
  layout: Layout,
  mobile: Smartphone,
  globe: Globe,
  rocket: Rocket,
  heart: Heart,
  chat: MessageCircle,
  mail: Mail,
  arrow: ArrowRight
};

interface DynamicIconProps {
  name?: string;
  className?: string;
}

export const DynamicIcon: React.FC<DynamicIconProps> = ({ name, className }) => {
  // Simple heuristic to map arbitrary strings to icons if exact match fails
  let IconComponent = IconMap['zap']; // Default

  if (name) {
    const lowerName = name.toLowerCase();
    if (IconMap[lowerName]) {
      IconComponent = IconMap[lowerName];
    } else if (lowerName.includes('star') || lowerName.includes('aval')) IconComponent = Star;
    else if (lowerName.includes('check') || lowerName.includes('ok')) IconComponent = CheckCircle;
    else if (lowerName.includes('user') || lowerName.includes('cliente')) IconComponent = Users;
    else if (lowerName.includes('shield') || lowerName.includes('seg')) IconComponent = Shield;
    else if (lowerName.includes('rocket') || lowerName.includes('fast')) IconComponent = Rocket;
  }

  return <IconComponent className={className} />;
};
