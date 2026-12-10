import { cn } from "@/lib/utils";

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

const BrandMark = ({ compact = false, className }: BrandMarkProps) => {
  return (
    <div className={cn("inline-flex flex-col items-start", className)}>
      <span className="text-[15px] font-semibold uppercase tracking-[0.08em] text-foreground">
        Tang KavThenG
      </span>
      {!compact && (
        <span className="mt-1 text-sm text-muted-foreground">Software developer</span>
      )}
    </div>
  );
};

export default BrandMark;
