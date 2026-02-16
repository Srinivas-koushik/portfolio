import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h4>Hello, I'm</h4>
                    <h1>G. Srinivas Koushik</h1>
                    <h3>Computer Science Student & Innovator</h3>
                    <p className="hero-bio">
                        Coding logic, lifting goals, and strumming dreams — I engineer tomorrow with purpose.
                        Passionate about building AI-driven, cloud-native, and full-stack applications.
                    </p>

                    <div className="social-links">
                        <a href="https://github.com/Srinivas-koushik" target="_blank" rel="noopener noreferrer" className="social-btn">
                            <FaGithub /> GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/g-srinivas-koushik-69506a217/" target="_blank" rel="noopener noreferrer" className="social-btn">
                            <FaLinkedin /> LinkedIn
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
