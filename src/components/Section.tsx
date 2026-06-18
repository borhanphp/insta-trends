import { ReactNode } from "react";

export function Section({
  index,
  title,
  subtitle,
  children,
}: {
  index: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="animate-fade-in">
      <div className="mb-4 flex items-center gap-3">
        <span className="ig-gradient flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white">
          {index}
        </span>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-white">{title}</h2>
          {subtitle && <p className="text-sm text-white/50">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}
