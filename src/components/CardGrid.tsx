import type { ReactNode } from 'react';

export default function CardGrid({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap">
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="card-grid">{children}</div>
    </div>
  );
}
