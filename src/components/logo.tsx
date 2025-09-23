import { cn } from "@/lib/utils";
import { Stethoscope } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Stethoscope className="h-7 w-7 text-primary" />
      <span className="text-xl font-headline font-semibold">RetinaGuard</span>
    </div>
  );
}
