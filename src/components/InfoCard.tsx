import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  iconColor?: string;
}

const InfoCard = ({ icon: Icon, title, children, iconColor = "text-primary" }: InfoCardProps) => {
  return (
    <div className="glass-panel p-8">
      <div className="flex items-center mb-4">
        <div className="rounded-lg bg-secondary p-3 border border-border mr-4">
          <Icon className={`h-6 w-6 ${iconColor}`} />
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      {children}
    </div>
  );
};

export default InfoCard;
