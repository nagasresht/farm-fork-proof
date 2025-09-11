import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineStepProps {
  title: string;
  description: string;
  icon: LucideIcon;
  status?: "completed" | "current" | "pending";
  className?: string;
}

export function TimelineStep({ 
  title, 
  description, 
  icon: Icon, 
  status = "pending",
  className 
}: TimelineStepProps) {
  const statusStyles = {
    completed: "bg-success text-success-foreground",
    current: "bg-primary text-primary-foreground",
    pending: "bg-muted text-muted-foreground"
  };

  const borderStyles = {
    completed: "border-success/20 bg-success/5",
    current: "border-primary/20 bg-primary/5",
    pending: "border-border bg-card"
  };

  return (
    <div className={cn("timeline-step", borderStyles[status], className)}>
      <div className={cn("p-3 rounded-full", statusStyles[status])}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <h4 className="font-semibold text-card-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  );
}