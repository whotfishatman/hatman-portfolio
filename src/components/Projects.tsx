import React, { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import ScrollableRow from './ScrollableRow';
import ProjectModal from './ProjectModal';
import { portfolioData } from '../data/portfolioData';

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-16 bg-netflix-black">
      <ScrollableRow title="Featured Projects">
        {portfolioData.projects.map((project) => (
          <div
            key={project.id}
            className="flex-shrink-0 bg-netflix-gray rounded-lg overflow-hidden w-80 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group cursor-pointer"
            onClick={() => openModal(project)}
          >
            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-semibold font-montserrat">Click to View Details</span>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-netflix-red transition-colors duration-300 font-montserrat">
                {project.title}
              </h3>
              <p className="text-netflix-lightgray text-sm mb-4 leading-relaxed font-montserrat">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map((tech, index) => (
                  <span
                    key={index}
                    className="bg-netflix-red/20 text-netflix-red px-2 py-1 rounded text-xs font-medium font-montserrat"
                  >
                    {tech}
                  </span>
                ))}
                {project.tech.length > 3 && (
                  <span className="text-netflix-lightgray text-xs px-2 py-1 font-montserrat">
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-netflix-lightgray hover:text-white text-sm transition-colors duration-300 font-montserrat"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Github size={16} className="mr-1" />
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-netflix-lightgray hover:text-netflix-red text-sm transition-colors duration-300 font-montserrat"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={16} className="mr-1" />
                  Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </ScrollableRow>

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;