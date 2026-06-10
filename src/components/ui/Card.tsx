import { cn } from "@/lib/utils";
import * as motion from "framer-motion/client";

export function Card({ children, className, href }: { children: React.ReactNode; className?: string; href?: string }) {
  const Comp = href ? motion.a : motion.div;
  
  return (
    <Comp
      href={href}
      whileHover={href ? { scale: 1.02 } : undefined}
      whileTap={href ? { scale: 0.98 } : undefined}
      className={cn(
        "rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 text-zinc-100 shadow-sm backdrop-blur-sm transition-all",
        href && "cursor-pointer hover:border-zinc-700 hover:bg-zinc-800/50",
        className
      )}
    >
      {children}
    </Comp>
  );
}
