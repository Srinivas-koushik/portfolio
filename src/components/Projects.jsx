import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'IoT-based Solar Tracker',
            description: 'Improved solar harvesting efficiency by 30% using dynamic orientation and IoT-based monitoring.'
        },
        {
            title: 'Face Anti-Spoofing System',
            description: 'Developed a computer vision–based model to distinguish real vs. spoofed faces for secure authentication.'
        }
    ];

    return (
        <section id="projects" className="section bg-alt">
            <div className="container">
                <h2 className="section-title">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
