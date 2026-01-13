'use client';

import React from 'react';
import { Environment } from '@/lib/types';

interface BadgeProps {
  environment: Environment | string;
}

export const Badge: React.FC<BadgeProps> = ({ environment }) => {
  let colorClass = 'bg-gray-100 text-gray-800';

  switch (environment) {
    case Environment.LIVE:
      colorClass = 'bg-green-100 text-green-800 border border-green-200';
      break;
    case Environment.TEST:
      colorClass = 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      break;
    case Environment.ACCEPTANCE:
      colorClass = 'bg-blue-100 text-blue-800 border border-blue-200';
      break;
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${colorClass}`}>
      {environment}
    </span>
  );
};
