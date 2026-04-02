import React from 'react';

function ProjectCard({ title, description, techs, demoLink, codeLink, icon }) {
  return (
    <div className="projeto-card">
      <div className="projeto-image">
        <i className={`fas ${icon}`}></i>
      </div>
      <div className="projeto-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="projeto-tech">
          {techs.map((tech, index) => (
            <span key={index}>{tech}</span>
          ))}
        </div>
        <div className="projeto-links">
          <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn-demo">Ver Demo</a>
          <a href={codeLink} className="btn-code">Código</a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;