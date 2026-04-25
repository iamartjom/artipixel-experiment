import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
}

export default function Logo({ className }: LogoProps) {
  return (
    <span className={cn("font-display font-black tracking-tighter", className)}>
      <span className="text-accent">arti</span>
      <span className="text-white">pixel</span>
    </span>
  );
}
