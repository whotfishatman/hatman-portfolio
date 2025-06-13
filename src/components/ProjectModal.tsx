import React from 'react';
import { X, Github, ExternalLink, Star } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  features: string[];
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-netflix-gray rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-64 object-cover rounded-t-lg"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-300"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-bold text-white mb-4 font-montserrat">
            {project.title}
          </h2>

          <p className="text-netflix-lightgray text-lg mb-6 leading-relaxed font-montserrat">
            {project.longDescription}
          </p>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-3 flex items-center font-montserrat">
              <Star size={20} className="mr-2 text-netflix-red" />
              Key Features
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {project.features.map((feature, index) => (
                <li key={index} className="text-netflix-lightgray flex items-start font-montserrat">
                  <span className="text-netflix-red mr-2">•</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-white mb-3 font-montserrat">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, index) => (
                <span
                  key={index}
                  className="bg-netflix-red/20 text-netflix-red px-3 py-1 rounded-full text-sm font-medium font-montserrat"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg transition-colors duration-300 font-montserrat"
            >
              <Github size={20} className="mr-2" />
              View Code
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center bg-netflix-red hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors duration-300 font-montserrat"
            >
              <ExternalLink size={20} className="mr-2" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;