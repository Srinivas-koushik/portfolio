import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2 className="section-title">About Me</h2>
                    <div className="about-content">
                        <div className="about-text">
                            <p>
                                I’m G. Srinivas Koushik, a Computer Science student (CGPA 8.8) at Geethanjali College of Engineering and Technology,
                                passionate about building AI-driven, cloud-native, and full-stack applications that create real-world impact.
                            </p>
                            <p>
                                My work bridges research, innovation, and engineering execution, empowering systems to think, learn, and scale intelligently.
                            </p>
                            <div className="about-highlights">
                                <div className="highlight-item">
                                    <h3>8.8</h3>
                                    <p>CGPA</p>
                                </div>
                                <div className="highlight-item">
                                    <h3>AI/ML</h3>
                                    <p>Specialization</p>
                                </div>
                                <div className="highlight-item">
                                    <h3>Cloud</h3>
                                    <p>Native</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
