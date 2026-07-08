import React from 'react';
import { motion } from 'framer-motion';

interface Project {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  isHighlighted?: boolean;
}

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className={`project-card p-6 rounded-lg ${
        project.isHighlighted ? 'border-2 border-cyan-400' : 'border border-gray-700'
      }`}
    >
      <h3 className="text-xl font-bold text-cyan-400">{project.name}</h3>
      {project.name === 'ReconX' && (
        <span className="inline-block bg-purple-600 text-xs px-2 py-1 rounded mt-2">
          Featured Tool
        </span>
      )}
      <p className="text-gray-300 mt-2">{project.description}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.technologies.map((tech) => (
          <span key={tech} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectCard;