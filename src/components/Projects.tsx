import { ArrowUpRight, Github, Layers, Terminal } from 'lucide-react';
import { portfolioData as data } from '../data/portfolioData';

const repositories = [
  { name: "Explain Like I’m Dumb", slug: 'explain-like-i-m-dumb', icon: Layers,
    summary: 'Explore one idea at five levels of detail, from a simple explanation to a technical breakdown.' },
  { name: 'Hatman Portfolio', slug: 'hatman-portfolio', icon: Terminal,
    summary: 'The source behind this site, built with React, TypeScript, Vite and Tailwind CSS.' }
];

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <h2 className="text-2xl font-bold mb-6">Selected projects</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {repositories.map(({ name, slug, icon: Icon, summary }) => (
          <a key={slug} className="repo" href={data.social.github + '/' + slug}>
            <div className="flex justify-between"><Icon size={32}/><ArrowUpRight/></div>
            <h3 className="text-xl font-bold mt-8">{name}</h3>
            <p className="text-neutral-300 mt-2">{summary}</p>
            <span className="flex gap-2 items-center mt-6 text-sm"><Github size={16}/> View on GitHub</span>
          </a>
        ))}
      </div>
      <h3 className="text-xl font-bold mt-12 mb-4">Banking projects</h3>
      {data.projects.map(project => (
        <details key={project.id} className="border-t border-neutral-700 py-4">
          <summary className="cursor-pointer font-semibold hover:text-red-400">{project.title}</summary>
          <p className="my-4 max-w-3xl text-neutral-300">{project.longDescription}</p>
          <ul className="list-disc pl-6">{project.features.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="mt-4 text-sm text-red-300">{project.tech.join(' · ')}</p>
        </details>
      ))}
    </section>
  );
}
