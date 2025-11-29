import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Train, CheckSquare, Square } from 'lucide-react';

const Logistics = () => {
    const [checkedItems, setCheckedItems] = useState({});

    const toggleCheck = (item) => {
        setCheckedItems(prev => ({
            ...prev,
            [item]: !prev[item]
        }));
    };

    const packingList = [
        "Dhoti/Kurta or Saree (Traditional wear)",
        "Comfortable walking shoes/Trekking shoes",
        "Water bottle (Reusable)",
        "Flashlight/Torch",
        "Personal medicines",
        "Mosquito repellent",
        "Light bedsheet/shawl",
        "Power bank",
        "Notebook and Pen",
        "Chanting beads"
    ];

    return (
        <section className="section logistics-section" id="logistics">
            <div className="container">
                <div className="logistics-grid">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="train-info-card"
                    >
                        <div className="card-header">
                            <Train size={24} />
                            <h3>Train Details</h3>
                        </div>
                        <div className="train-details">
                            <div className="journey-leg">
                                <h4>Onward Journey</h4>
                                <p className="train-name">12163 - LTT MAS EXP</p>
                                <div className="time-row">
                                    <span>Dep: LTT (18:45)</span>
                                    <span className="arrow">→</span>
                                    <span>Arr: HX (12:30)</span>
                                </div>
                            </div>
                            <div className="divider"></div>
                            <div className="journey-leg">
                                <h4>Return Journey</h4>
                                <p className="train-name">12164 - MAS LTT EXP</p>
                                <div className="time-row">
                                    <span>Dep: HX (16:00)</span>
                                    <span className="arrow">→</span>
                                    <span>Arr: LTT (10:00)</span>
                                </div>
                            </div>
                        </div>
                        <div className="note">
                            <p>*Please book tickets in advance. Group booking is closed.</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="packing-list-card"
                    >
                        <div className="card-header">
                            <CheckSquare size={24} />
                            <h3>Packing Essentials</h3>
                        </div>
                        <ul className="packing-items">
                            {packingList.map((item, index) => (
                                <li
                                    key={index}
                                    className={checkedItems[item] ? 'checked' : ''}
                                    onClick={() => toggleCheck(item)}
                                >
                                    {checkedItems[item] ?
                                        <CheckSquare size={20} className="icon-check checked" /> :
                                        <Square size={20} className="icon-check" />
                                    }
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                </div>
            </div>

            <style>{`
        .logistics-section {
          background-color: var(--color-sand);
          background-image: radial-gradient(var(--color-cream) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .logistics-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
        }

        .train-info-card, .packing-list-card {
          background: var(--color-white);
          padding: var(--spacing-md);
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: var(--spacing-md);
          color: var(--color-forest-green);
          border-bottom: 2px solid var(--color-cream);
          padding-bottom: var(--spacing-sm);
        }

        .card-header h3 {
          margin: 0;
          font-size: 1.5rem;
        }

        .journey-leg h4 {
          color: var(--color-saffron);
          font-size: 0.9rem;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .train-name {
          font-weight: 700;
          font-size: 1.2rem;
          margin-bottom: 8px;
        }

        .time-row {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-text-light);
          font-family: monospace;
          font-size: 1rem;
        }

        .divider {
          height: 1px;
          background: var(--color-sand);
          margin: var(--spacing-sm) 0;
        }

        .note {
          margin-top: var(--spacing-md);
          font-size: 0.85rem;
          color: var(--color-text-light);
          font-style: italic;
        }

        .packing-items li {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 0;
          cursor: pointer;
          transition: var(--transition-fast);
          border-bottom: 1px solid var(--color-cream);
        }

        .packing-items li:hover {
          background-color: var(--color-cream);
          padding-left: 8px;
          border-radius: 4px;
        }

        .icon-check {
          color: var(--color-text-light);
        }

        .icon-check.checked {
          color: var(--color-forest-green);
        }

        .packing-items li.checked span {
          text-decoration: line-through;
          color: var(--color-text-light);
        }

        @media (max-width: 768px) {
          .logistics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </section>
    );
};

export default Logistics;
