import ProjectCard from '../ProjectCard';

export default function ProjectCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ProjectCard
        title="DevTrack"
        description="A comprehensive project management application with real-time collaboration features"
        stack={["React", "Node.js", "MongoDB"]}
        gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        index={0}
      />
    </div>
  );
}
