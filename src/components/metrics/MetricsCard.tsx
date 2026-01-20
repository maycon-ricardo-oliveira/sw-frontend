interface CardProps {
  title: string;
  emoji?: string;
  children: React.ReactNode;
}

export function MetricsCard({ title, emoji, children }: CardProps) {
  return (
    <div className="bg-white border border-[#dadada] rounded shadow p-5">
      <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
        {emoji && <span>{emoji}</span>}
        {title}
      </h2>
      {children}
    </div>
  );
}
