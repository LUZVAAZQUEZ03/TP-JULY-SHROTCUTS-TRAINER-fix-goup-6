import type { Shortcut } from '../types';

interface ShortcutPracticeVisualProps {
  shortcuts: Shortcut[];
  description: string;
}

export function ShortcutPracticeVisual({ shortcuts }: ShortcutPracticeVisualProps) {
  return (
    <div className="text-slate-400">
      TODO: migrar ShortcutPracticeVisual ({shortcuts.length} atajos) — ver original en
      src/features/training/components/ShortcutPracticeVisual.tsx
    </div>
  );
}