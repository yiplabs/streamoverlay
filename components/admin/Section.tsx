import type { ReactNode } from 'react';
import { Glass } from '@/components/Glass';

export function Section({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: ReactNode;
}) {
  return (
    <Glass className="px-5 py-5">
      <div className="mb-4">
        <h2
          className="text-[18px] leading-tight"
          style={{ fontFamily: 'Cabinet Grotesk', fontWeight: 800, letterSpacing: '-0.02em' }}
        >
          {title}
        </h2>
        {desc && <div className="mt-1 text-[12px] text-white/55">{desc}</div>}
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </Glass>
  );
}
