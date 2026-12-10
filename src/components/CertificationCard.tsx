import { Award, School, Calendar } from "lucide-react";

interface CertificationCardProps {
  name: string;
  issuer: string;
  date: string;
  description: string;
  index?: number;
}

const CertificationCard = ({ name, issuer, date, description }: CertificationCardProps) => {
  return (
    <div className="glass-panel p-6">
      <div className="flex items-start">
        <div className="rounded-lg bg-secondary p-3 border border-border mr-4 mt-1">
          <Award className="h-6 w-6 text-foreground" />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-1">{name}</h3>
          <div className="flex flex-wrap items-center text-sm text-muted-foreground mb-3">
            <School className="h-4 w-4 mr-1" />
            <span>{issuer}</span>
            {date && (
              <>
                <span className="mx-2">•</span>
                <Calendar className="h-4 w-4 mr-1" />
                <span>{date}</span>
              </>
            )}
          </div>
          {description && <p className="text-muted-foreground">{description}</p>}
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;
