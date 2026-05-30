import { UserRole } from '../../types';

interface RoleBadgeProps {
  role: UserRole;
  className?: string;
}

export default function RoleBadge({ role, className = '' }: RoleBadgeProps) {
  let label = 'Öğrenci / Veli';
  let colors = 'bg-blue-50 text-blue-700 border-blue-200';

  if (role === 'admin') {
    label = 'Kurum Müdürü';
    colors = 'bg-indigo-50 text-indigo-700 border-indigo-200';
  } else if (role === 'teacher') {
    label = 'Öğretmen';
    colors = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full border ${colors} ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${role === 'admin' ? 'bg-indigo-500' : role === 'teacher' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
      {label}
    </span>
  );
}
