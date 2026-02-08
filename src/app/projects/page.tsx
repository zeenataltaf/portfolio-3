import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section className="max-w-6xl mx-auto py-24">
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-3 gap-8">
        <ProjectCard
          title="E-Commerce"
          desc="Next.js store"
          image="/project 1.jfif"
        />
        <ProjectCard
          title="AI Dashboard"
          desc="Automation UI"
          image="/project 2.jfif"
        />
        <ProjectCard
          title="Portfolio"
          desc="Personal website"
          image="/project 3.jfif"
        />
      </div>
    </section>
  );
}
