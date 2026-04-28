import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  variant?: "primary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  onClick,
  children,
  className,
  target,
  rel,
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-widest transition-all duration-300 active:scale-95 text-xs";
  
  const variants = {
    primary: "cta-button-style rounded-full",
    ghost: "ghost-button-style rounded-xl px-10 py-4",
    glass: "glass-pill text-primary hover:border-accent hover:text-accent rounded-full",
  };

  const sizes = {
    sm: "px-5 py-2.5",
    md: "px-8 py-3.5",
    lg: "px-10 py-4.5",
  };

  const styles = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={styles} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={styles}>
      {children}
    </button>
  );
}

