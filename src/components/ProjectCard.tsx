
import { motion } from "framer-motion";
import { LucideIcon, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  code: string;
  category: string;
  icon: LucideIcon;
}

const ProjectCard = ({ title, description, image, tags, code, category, icon: Icon }: ProjectCardProps) => {
  const getCategoryName = (category: string) => {
    return category === "iot" ? "IoT" : category === "ai" ? "AI & ML" : category;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="glass-panel overflow-hidden flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <div className="absolute top-3 left-3 rounded-lg bg-card border border-border px-3 py-1 flex items-center text-xs font-medium z-10 rounded-md">
          <Icon className="w-5 h-5" />
          <span className="ml-1.5 capitalize">{getCategoryName(category)}</span>
        </div>
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6 flex-grow">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map(tag => (
            <span key={tag} className="hud-pill">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex justify-center">
          <motion.a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
            whileHover={{ scale: 1.05, color: "hsl(var(--foreground))" }}
            whileTap={{ scale: 0.95 }}
          >
            <Github className="mr-1.5 h-4 w-4" />
            Source Code
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
