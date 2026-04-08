import SectionWrapper from "./SectionWrapper";
import TiltCard from "./TiltCard";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Pmago",
    tag: "E-commerce Site",
    description:
      "Developed a responsive full-stack e-commerce platform using the MERN stack, implementing user authentication, product catalog management, and seamless checkout functionalities.",
    link: "https://github.com/Priyanshu35a/E-Commerce",
  },
  {
    title: "RAG-based AI Teaching Assistant",
    tag: "AI / ML",
    description:
      "Built an intelligent educational tool using Retrieval-Augmented Generation (RAG) and machine learning techniques to provide contextually accurate, automated responses to student queries based on course materials.",
    link: "https://example.com/rag-teaching-assistant",
  },
  {
    title: "EcoVision AI",
    tag: "Hackathon",
    description:
      "Developed a hackathon submission focusing on artificial intelligence applications under Team Neuronex.",
    link: "https://example.com/ecovision-ai",
  },
  {
    title: "CodeForge",
    tag: "System Design",
    description:
      "Modeled system architecture by creating comprehensive UML Use Case diagrams for project planning.",
    link: "https://example.com/codeforge",
  },
];

const Projects = () => (
  <SectionWrapper id="projects" title="Projects">
    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      {projects.map((p, i) => (
        <TiltCard key={p.title} className="h-full">
          <div className="glass rounded-xl p-6 h-full flex flex-col glow-border group hover:border-primary/40 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                {p.tag}
              </span>
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground group-hover:text-primary transition-colors"
                  aria-label={`Visit ${p.title}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : (
                <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
              )}
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed flex-1">
              {p.description}
            </p>
          </div>
        </TiltCard>
      ))}
    </div>
  </SectionWrapper>
);

export default Projects;
