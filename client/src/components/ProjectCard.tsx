import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  stack: string[];
  gradient: string | null;
  image?: string | null;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  stack,
  gradient,
  image,
  index,
}: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: (index % 9) * 0.1, duration: 0.5 }}
    >
      <Card
        className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group"
        data-testid={`card-project-${index}`}
      >
        <div className="aspect-[3/2] relative">
          {image ? (
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              style={{
                background: gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
              className="w-full h-full"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/50" />
        </div>

        <div className="p-6 space-y-4">
          <h3
            className="text-xl md:text-2xl font-display font-semibold text-foreground group-hover:text-primary transition-colors"
            data-testid={`text-project-title-${index}`}
          >
            {title}
          </h3>

          <p
            className="text-sm text-muted-foreground leading-relaxed"
            data-testid={`text-project-description-${index}`}
          >
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {stack.map((tech, i) => (
              <Badge
                key={i}
                variant="outline"
                className="border-primary/30 text-primary text-xs"
                data-testid={`badge-tech-${index}-${i}`}
              >
                {tech}
              </Badge>
            ))}
          </div>

          <Button
            variant="outline"
            className="w-full border-primary/50 text-primary hover:bg-primary/10 group/btn"
            onClick={() => console.log(`View project: ${title}`)}
            data-testid={`button-view-project-${index}`}
          >
            View Project
            <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
