import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "accent" | "muted" | "outline";
  className?: string;
}

export default function Badge({
  children,
  variant = "accent",
  className,
}: BadgeProps) {
  const variants = {
    accent: "bg-accent/10 text-accent border-accent/20",
    muted: "bg-surface-2 text-text-muted border-border",
    outline: "bg-transparent text-text-muted border-border border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
