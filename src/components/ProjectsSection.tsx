import React from 'react';
import { useInViewAnimation } from '../hooks/useInViewAnimation';

const PROJECTS = [
  {
    name: "evr",
    description: "From idea to millions raised for a web3 AI product",
    imgUrl: "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif"
  },
  {
    name: "Automation Machines",
    description: "Streamlining industrial automation processes",
    imgUrl: "https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif"
  },
  {
    name: "xPortfolio",
    description: "Modern portfolio management platform",
    imgUrl: "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif"
  }
];

function ProjectItem({ project, index }: { project: typeof PROJECTS[0], index: number }) {
  const { ref, isInView } = useInViewAnimation(0.2);

  return (
    <div 
      ref={ref} 
      className={`flex flex-col gap-6 w-full ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}
      style={{ animationDelay: `${index * 0.1 + 0.1}s` }}
    >
      <div className="ml-12 md:ml-28">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#051A24] mb-2">{project.name}</h3>
        <p className="text-sm md:text-base text-[#051A24]/70">{project.description}</p>
      </div>
      <img 
        src={project.imgUrl} 
        alt={project.name} 
        className="w-full rounded-2xl shadow-lg object-cover h-[300px] md:h-[600px]"
      />
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col gap-16 md:gap-20">
      {PROJECTS.map((project, idx) => (
        <ProjectItem key={idx} project={project} index={idx} />
      ))}
    </section>
  );
}
