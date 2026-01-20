interface LoadingProps {
  label?: string;
}

export function Loading({ label = "Loading..." }: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-center min-h-[200px] text-gray-600"
    >
      <div className="flex items-center gap-3">
        <span className="animate-spin text-xl">⏳</span>
        <span className="text-sm font-medium">{label}</span>
      </div>
    </div>
  );
}
