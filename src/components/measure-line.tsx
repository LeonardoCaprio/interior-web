import { cn } from "@/lib/cn";

export function MeasureLine({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("measure-line measure-animate w-full", className)} />
  );
}
