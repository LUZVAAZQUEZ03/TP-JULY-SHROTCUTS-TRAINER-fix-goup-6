"use client";

import { useState } from 'react';
import { useShortcutStore } from '@/features/training/useShortcutStore';
import { ShortcutPracticeVisual } from '@/features/training/components/ShortcutPracticeVisual';
import { ChoiceBoard } from '@/features/training/components/ChoiceBoard';
import { ToolHeader } from '@/features/training/components/ToolHeader';
import { FilterBar } from '@/features/training/components/FilterBar';
import { ToolGlow } from '@/features/training/components/ToolGlow';
import { filterByTool } from '@/features/training/utils';
import { PillToggle } from '@/shared/components/PillToggle';
import { useTranslation } from '@/features/translation/useTranslation';

type WinMode = 'visual' | 'choice';

const WIN_MODES: ReadonlyArray<{ value: WinMode; label: string }> = [
  { value: 'visual', label: 'Visual' },
  { value: 'choice', label: 'Opción múltiple' },
];

export default function WindowsPage() {
  const { t } = useTranslation();
  const shortcuts = useShortcutStore((s) => s.shortcuts);
  const selectedLevel = useShortcutStore((s) => s.selectedLevel);
  const [mode, setMode] = useState<WinMode>('visual');

  let pool = filterByTool(shortcuts, 'Windows');
  if (selectedLevel !== null) pool = pool.filter((s) => s.level === selectedLevel);

  return (
    <main className="min-h-screen w-full bg-transparent text-slate-100 light:text-slate-900 flex flex-col items-center p-6 gap-8">
      <ToolGlow tool="Windows" />
      <ToolHeader tool="Windows" />
      <FilterBar activeCategory="Windows" />

      <div
        role="group"
        aria-label={t('Modo de práctica')}
        className="flex items-center gap-2 flex-wrap justify-center"
      >
        {WIN_MODES.map((m) => (
          <PillToggle key={m.value} active={mode === m.value} onClick={() => setMode(m.value)}>
            {t(m.label)}
          </PillToggle>
        ))}
      </div>

      {mode === 'visual' ? (
        <ShortcutPracticeVisual
          shortcuts={pool}
          description="Practicá las combinaciones visualmente. En modo activo no es posible: el sistema operativo las ejecuta antes de que el navegador pueda registrarlas."
        />
      ) : (
        <ChoiceBoard key="win-choice" tool="Windows" />
      )}
    </main>
  );
}