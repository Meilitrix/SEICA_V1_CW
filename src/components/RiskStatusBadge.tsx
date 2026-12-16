import { AlertTriangle, CheckCircle2, Eye } from 'lucide-react';
import { RiskCategory } from '../types/solar';

interface RiskStatusIndicatorProps {
  category: RiskCategory;
  label: string;
  size?: 'sm' | 'md';
}

export function RiskStatusIndicator({
  category,
  label,
  size = 'md',
}: RiskStatusIndicatorProps) {
  const styles: Record<
    RiskCategory,
    { container: string; iconColor: string; Icon: typeof CheckCircle2 }
  > = {
    low: {
      container: 'bg-[#f2f9f5] text-[#144332] border-[#c5e2d2]',
      iconColor: 'text-[#15803d]',
      Icon: CheckCircle2,
    },
    moderate: {
      container: 'bg-amber-50 text-amber-900 border-amber-200',
      iconColor: 'text-amber-700',
      Icon: Eye,
    },
    elevated: {
      container: 'bg-red-50 text-red-900 border-red-200',
      iconColor: 'text-red-700',
      Icon: AlertTriangle,
    },
  };

  const current = styles[category];
  const Icon = current.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border font-medium whitespace-nowrap shrink-0 ${
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs'
      } ${current.container}`}
    >
      <Icon className={`h-3.5 w-3.5 shrink-0 ${current.iconColor}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
