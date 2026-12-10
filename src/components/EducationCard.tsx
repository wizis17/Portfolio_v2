import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

interface EducationCardProps {
  institution: string;
  degree: string;
  field: string;
  duration: string;
  location: string;
  cgpa?: string;
  grade?: string;
  details: string[];
  index?: number;
}

const EducationCard = ({ institution, degree, field, duration, location, cgpa, grade, details }: EducationCardProps) => {
  const score = cgpa ? `CGPA: ${cgpa}` : grade ? `Grade: ${grade}` : null;

  return (
    <div className="glass-panel p-6 md:p-7">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex items-start gap-4">
          <div className="hidden shrink-0 rounded-lg border border-border bg-secondary p-2.5 sm:block">
            <GraduationCap className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold leading-snug">{degree}</h3>
            <p className="mt-0.5 font-medium text-foreground/80">{institution}</p>
            <p className="mt-1 text-sm text-muted-foreground">{field}</p>
          </div>
        </div>
        <span className="mt-2 inline-flex shrink-0 items-center gap-1.5 text-sm text-muted-foreground sm:mt-0.5">
          <Calendar className="h-4 w-4" />
          {duration}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground sm:pl-[3.25rem]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-4 w-4" />
          {location}
        </span>
        {score && (
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4" />
            {score}
          </span>
        )}
      </div>

      {details.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground sm:ml-[3.25rem]">
          {details.map((detail, i) => (
            <li key={i}>{detail}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EducationCard;
