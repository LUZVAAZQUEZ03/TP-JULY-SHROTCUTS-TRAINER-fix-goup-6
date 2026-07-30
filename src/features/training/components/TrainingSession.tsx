interface TrainingSessionProps {
  tool: string;
  description: string;
}

export function TrainingSession({ tool, description }: TrainingSessionProps) {
  return (
    <main className="min-h-screen flex items-center justify-center text-slate-400">
      <p>
        TODO: migrar TrainingSession para {tool} ({description}) — ver original en
        src/features/training/components/TrainingSession.tsx
      </p>
    </main>
  );
}