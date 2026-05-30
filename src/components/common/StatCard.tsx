import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  color?: 'indigo' | 'emerald' | 'amber' | 'rose' | 'blue';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  description,
  color = 'indigo',
  trend
}: StatCardProps) {
  const colorMaps = {
    indigo: {
      bg: 'bg-indigo-50 text-indigo-600 border-indigo-150',
      iconBg: 'bg-indigo-100 text-indigo-700',
    },
    emerald: {
      bg: 'bg-emerald-50 text-emerald-600 border-emerald-150',
      iconBg: 'bg-emerald-100 text-emerald-700',
    },
    amber: {
      bg: 'bg-amber-50 text-amber-600 border-amber-150',
      iconBg: 'bg-amber-100 text-amber-700',
    },
    rose: {
      bg: 'bg-rose-50 text-rose-600 border-rose-150',
      iconBg: 'bg-rose-100 text-rose-700',
    },
    blue: {
      bg: 'bg-blue-50 text-blue-600 border-blue-150',
      iconBg: 'bg-blue-100 text-blue-700',
    }
  };

  const choice = colorMaps[color];

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between transition-all hover:shadow-md hover:border-gray-200">
      <div className="space-y-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-800 tracking-tight">{value}</span>
          {trend && (
            <span className={`text-xs font-semibold flex items-center ${trend.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
              {trend.isPositive ? '↑' : '↓'} {trend.value}
            </span>
          )}
        </div>
        {description && <p className="text-xs text-gray-500 font-medium">{description}</p>}
      </div>
      <div className={`p-3 rounded-lg ${choice.iconBg}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}
