'use client';

import { 
  InformationCircleIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon 
} from '@heroicons/react/24/solid';

interface AlertProps {
  variant: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
}

export function Alert({ variant, title, message }: AlertProps) {
  const styles = {
    info: {
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      icon: InformationCircleIcon,
      iconColor: 'text-blue-500',
    },
    success: {
      bg: 'bg-success/10',
      border: 'border-success/20',
      icon: CheckCircleIcon,
      iconColor: 'text-success',
    },
    warning: {
      bg: 'bg-warning/10',
      border: 'border-warning/20',
      icon: ExclamationTriangleIcon,
      iconColor: 'text-warning',
    },
    error: {
      bg: 'bg-danger/10',
      border: 'border-danger/20',
      icon: XCircleIcon,
      iconColor: 'text-danger',
    },
  };

  const style = styles[variant];
  const Icon = style.icon;

  return (
    <div className={`${style.bg} ${style.border} border rounded-lg p-4`}>
      <div className="flex gap-3">
        <Icon className={`w-5 h-5 ${style.iconColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm text-text-muted">{message}</p>
        </div>
      </div>
    </div>
  );
}
