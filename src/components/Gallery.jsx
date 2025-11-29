import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
  const images = [
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-09.jpg", // Temple
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-101.jpg", // Nature
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-11.jpg", // Forest
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-14.jpg", // Scenic
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-13.jpg", // Landscape
    "https://www.indiadivine.org/wp-content/uploads/2014/06/ahobilam-08.jpg"  // Ritual
  ];

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Glimpses of Divinity</span>
          <h2>Photo Gallery</h2>
        </div>

        <div className="gallery-grid">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`gallery-item item-${index}`}
            >
              <img src={src} alt={`Ahobilam Gallery ${index + 1}`} loading="lazy" />
              <div className="overlay">
                <span>View Full</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .gallery-section {
          background-color: var(--color-cream);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 250px;
          gap: var(--spacing-sm);
        }

        .gallery-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .gallery-item:hover img {
          transform: scale(1.1);
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(45, 74, 62, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .gallery-item:hover .overlay {
          opacity: 1;
        }

        .overlay span {
          color: var(--color-white);
          border: 1px solid var(--color-white);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* Masonry-like layout for variety */
        .item-0 { grid-column: span 2; grid-row: span 2; }
        .item-3 { grid-row: span 2; }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr;
            grid-auto-rows: 200px;
          }
          .item-0 { grid-column: span 2; grid-row: span 1; }
          .item-3 { grid-row: span 1; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
