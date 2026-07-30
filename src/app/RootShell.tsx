"use client";

import { usePathname } from "next/navigation";
import { LanguageToggle } from "@/features/translation/LanguageToggle";
import { ThemeToggle } from "@/features/theme/ThemeToggle";
import { useTranslation } from "@/features/translation/useTranslation";
import { TOOL_PATHS } from "@/features/training/tools";

const TRAINING_PATHS = new Set(TOOL_PATHS);

export function RootShell({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const showBar = !TRAINING_PATHS.has(pathname);

   return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2 focus:rounded-lg focus:bg-sky-500 focus:text-slate-950 focus:font-semibold"
      >
        {t('Saltar al contenido')}
      </a>

      {showBar && (
        <nav
          aria-label={t('Preferencias')}
          className="flex items-center justify-end gap-2 px-4 py-2 bg-transparent"
        >
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      )}

      <div id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </div>
    </>
  );
}