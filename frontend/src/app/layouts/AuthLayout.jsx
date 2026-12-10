import React from 'react';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[var(--color-background)]">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-[var(--color-border)] shadow-sm">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-8 rounded-lg bg-[var(--color-primary)] text-[var(--color-foreground)] flex items-center justify-center font-bold font-['Bricolage_Grotesque'] text-lg">N</span>
            <span className="text-xl font-bold font-['Bricolage_Grotesque'] tracking-tight text-[var(--color-foreground)]">SkillUp</span>
          </div>
          <h2 className="type-h3 text-[var(--color-foreground)]">{title}</h2>
          {subtitle && (
            <p className="mt-2 type-small text-[var(--color-muted)]">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
