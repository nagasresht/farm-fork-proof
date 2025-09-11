import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
}

export function FeatureCard({ 
  title, 
  description, 
  icon: Icon, 
  className,
  children 
}: FeatureCardProps) {
  return (
    <div className={cn("feature-card group", className)}>
      {Icon && (
        <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-card-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      {children}
    </div>
  );
}