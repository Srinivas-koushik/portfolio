import React from 'react';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages & Tools",
            skills: ["Python", "Java", "SQL", "FastAPI", "React", "TypeScript", "PostgreSQL", "SQLAlchemy"]
        },
        {
            title: "AI/ML",
            skills: ["LLaMA 3.1", "Qdrant", "NLP", "Speech Recognition", "GNNs", "PyTorch", "RDKit"]
        },
        {
            title: "Systems & Cloud",
            skills: ["Microservices", "Cloud (EKS)", "SonarQube"]
        }
    ];

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Tech Stack</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category">
                            <h3>{category.title}</h3>
                            <div className="skill-tags">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
