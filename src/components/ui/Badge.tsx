import { cn } from "@/lib/utils";

export function Badge({ children, className, variant = "default" }: { children: React.ReactNode; className?: string; variant?: "default" | "outline" }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
      variant === "default" ? "bg-zinc-800 text-zinc-100 border border-zinc-700" : "border border-zinc-700 text-zinc-300",
      className
    )}>
      {children}
    </span>
  );
}
