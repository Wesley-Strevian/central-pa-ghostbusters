import { cn } from '@/lib/utils';

// Vigo painting frame — Ghostbusters II (1989) reference. Ornate gold frame.
export function VigoFrame({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn('relative inline-block', className)}>
      <svg
        viewBox="0 0 400 500"
        className="block h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="vg-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7B94A" />
            <stop offset="40%" stopColor="#8A6323" />
            <stop offset="55%" stopColor="#D9A947" />
            <stop offset="80%" stopColor="#503512" />
            <stop offset="100%" stopColor="#D9A947" />
          </linearGradient>
          <radialGradient id="vg-bg" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF5EE0" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#6B1E4E" />
            <stop offset="100%" stopColor="#180013" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="400" height="500" fill="url(#vg-frame)" />
        <rect x="28" y="28" width="344" height="444" fill="url(#vg-bg)" />
        {/* Ornate corner scrolls */}
        {[
          [18, 18],
          [360, 18],
          [18, 460],
          [360, 460],
        ].map(([x, y], i) => (
          <circle key={i} cx={x + 11} cy={y + 11} r="10" fill="url(#vg-frame)" stroke="#2c1c00" strokeWidth="2" />
        ))}
      </svg>
      <div className="absolute inset-[28px] overflow-hidden">{children}</div>
    </div>
  );
}
