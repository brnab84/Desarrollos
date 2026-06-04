import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export const Card = ({ className, title, description, children, ...props }: CardProps) => {
  return (
    <div
      className={cn('bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden', className)}
      {...props}
    >
      {(title || description) && (
        <div className="p-6 border-b border-slate-100">
          {title && <h3 className="text-xl font-semibold leading-none tracking-tight">{title}</h3>}
          {description && <p className="text-sm text-slate-500 mt-1.5">{description}</p>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
};
