import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content container">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-subtitle"
        >
          ISKCON Chowpatty IYS Presents
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-title"
        >
          Ahobilam Yatra
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hero-description"
        >
          A spiritual journey to the abode of Lord Narasimha.
          <br /> Experience the divine in the Nallamala Hills.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero-actions"
        >
          <a href="#itinerary" className="btn btn-primary">View Itinerary</a>
          <a href="#logistics" className="btn btn-secondary">Join Yatra</a>
        </motion.div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url('https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam.jpg'); 
          background-size: cover;
          background-position: center;
          color: var(--color-white);
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(45, 74, 62, 0.3), rgba(45, 74, 62, 0.8));
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
        }

        .hero-subtitle {
          display: block;
          font-family: var(--font-body);
          font-size: 1.2rem;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: var(--spacing-sm);
          color: var(--color-saffron-light);
        }

        .hero-title {
          color: var(--color-white);
          margin-bottom: var(--spacing-sm);
          text-shadow: 0 4px 20px rgba(0,0,0,0.3);
        }

        .hero-description {
          font-size: 1.2rem;
          margin-bottom: var(--spacing-lg);
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          color: var(--color-sand);
        }

        .hero-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
        }

        .btn-secondary {
          border-color: var(--color-white);
          color: var(--color-white);
        }
        
        .btn-secondary:hover {
          background-color: var(--color-white);
          color: var(--color-forest-green);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 3.5rem;
          }
          .hero-actions {
            flex-direction: column;
            gap: var(--spacing-sm);
            padding: 0 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
