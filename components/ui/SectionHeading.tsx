import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  overline?: string;
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
}

export default function SectionHeading({
  overline,
  title,
  subtitle,
  className,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {overline && (
        <span className="text-accent text-[10px] font-black tracking-[0.4em] uppercase mb-6 block">
          {overline}
        </span>
      )}
      <h2 className="text-4xl md:text-6xl font-bold font-logo leading-[1.1] tracking-tight mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-muted text-lg md:text-xl max-w-2xl leading-relaxed", centered ? "mx-auto" : "mx-0")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
