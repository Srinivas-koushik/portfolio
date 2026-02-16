import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: 'AI Intern',
            company: 'Aiden AI',
            period: 'Recent',
            description: [
                'Built an AI-powered interviewer using LLaMA 3.1, FastAPI microservices, Qdrant vector search, and NLP pipelines.',
                'Developed React + TypeScript dashboards with voice-enabled UIs and deployed solutions seamlessly on AWS EKS.'
            ]
        },
        {
            id: 2,
            role: 'Developer Workflow Enhancement',
            company: 'Palo Alto Networks',
            period: 'Previous',
            description: [
                'Enhanced developer workflows, improving efficiency by 40% and boosting agility by 35%.'
            ]
        },
        {
            id: 3,
            role: 'Web Performance Optimization',
            company: 'ACCELQ',
            period: 'Previous',
            description: [
                'Optimized web performance by 20% and increased user engagement by 15% through clean architecture and efficient front-end integration.'
            ]
        }
    ];

    return (
        <section id="experience" className="section bg-alt">
            <div className="container">
                <h2 className="section-title">Experience & Highlights</h2>
                <div className="experience-grid">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            className="experience-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <h3>{exp.role}</h3>
                            <h4>{exp.company}</h4>
                            <span className="period">{exp.period}</span>
                            <ul>
                                {exp.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
