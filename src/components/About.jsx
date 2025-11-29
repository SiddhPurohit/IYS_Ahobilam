import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    const temples = [
        { name: "Jwala Narasimha", desc: "The spot of the Lord's fierce anger." },
        { name: "Ahobila Narasimha", desc: "The main shrine, Ugra Narasimha." },
        { name: "Malola Narasimha", desc: "The beloved Lord with Lakshmi." },
        { name: "Kroda Narasimha", desc: "The Boar-faced form." },
        { name: "Karanja Narasimha", desc: "Under the Karanja tree." },
        { name: "Bhargava Narasimha", desc: "Where Bhargava Rama performed penance." },
        { name: "Yogananda Narasimha", desc: "Teaching yoga to Prahlada." },
        { name: "Chatravata Narasimha", desc: "Under the Banyan tree." },
        { name: "Pavana Narasimha", desc: "The peaceful form by the river." },
    ];

    return (
        <section className="section about-section" id="about">
            <div className="container">
                <div className="about-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-text"
                    >
                        <span className="section-subtitle">Discover the Legend</span>
                        <h2>The Nine Forms of Narasimha</h2>
                        <p>
                            Ahobilam is the only place where all nine forms of Lord Narasimha are worshipped.
                            Nestled in the majestic Nallamala hills, this holy dham is where the Lord appeared
                            to protect his devotee Prahlada.
                        </p>
                        <p>
                            The yatra will take us through dense forests, rocky paths, and scenic waterfalls
                            to visit these ancient shrines, each vibrating with spiritual energy.
                        </p>
                    </motion.div>

                    <div className="temples-grid">
                        {temples.map((temple, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="temple-card"
                            >
                                <h3>{temple.name}</h3>
                                <p>{temple.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .about-section {
          background-color: var(--color-cream);
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
          align-items: center;
        }

        .section-subtitle {
          color: var(--color-saffron);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 600;
          font-size: 0.9rem;
          display: block;
          margin-bottom: var(--spacing-xs);
        }

        .about-text p {
          margin-bottom: var(--spacing-sm);
          font-size: 1.1rem;
          color: var(--color-text-light);
        }

        .temples-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--spacing-sm);
        }

        .temple-card {
          background: var(--color-white);
          padding: var(--spacing-sm);
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
          transition: var(--transition-fast);
          border-left: 4px solid var(--color-forest-light);
        }

        .temple-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          border-left-color: var(--color-saffron);
        }

        .temple-card h3 {
          font-size: 1.1rem;
          margin-bottom: 0.2rem;
          color: var(--color-forest-green);
        }

        .temple-card p {
          font-size: 0.9rem;
          color: var(--color-text-light);
        }

        @media (max-width: 968px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 480px) {
          .temples-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    );
};

export default About;
