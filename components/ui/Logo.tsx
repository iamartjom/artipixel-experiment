import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <span className={cn("font-logo font-bold tracking-tight", className)}>
      <span className="text-accent">arti</span>
      <span className="text-primary">pixel</span>
    </span>
  );
}
