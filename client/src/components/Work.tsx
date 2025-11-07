import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "DevTrack",
    description: "A comprehensive project management application with real-time collaboration features, task tracking, and team analytics.",
    stack: ["React", "Node.js", "MongoDB"],
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    title: "Shoply",
    description: "Modern e-commerce platform with secure payment processing, inventory management, and personalized shopping experience.",
    stack: ["Next.js", "Stripe", "Tailwind"],
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    title: "AI Resume Builder",
    description: "Intelligent resume creation tool powered by AI, offering smart suggestions and professional templates for job seekers.",
    stack: ["OpenAI API", "Flask", "TypeScript"],
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2
            className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground"
            data-testid="text-work-heading"
          >
            Selected Work
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
