import { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  style?: CSSProperties;
}

export function Card({ children, className = '', hover = false, style }: CardProps) {
  return (
    <div
      className={`bg-card p-6 rounded-2xl border border-border ${hover ? 'hover:shadow-md transition-shadow' : ''
        } ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
