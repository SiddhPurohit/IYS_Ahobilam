import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';

const Itinerary = () => {
  const schedule = [
    {
      day: "Day 1",
      date: "Friday, Nov 15",
      title: "Departure from Mumbai",
      details: [
        "Meet at CSMT Station at 2:00 PM",
        "Board the train to Cuddapah",
        "Kirtan and Prasadam on train"
      ]
    },
    {
      day: "Day 2",
      date: "Saturday, Nov 16",
      title: "Arrival & Lower Ahobilam",
      details: [
        "Reach Cuddapah and transfer to Ahobilam",
        "Check-in and refresh",
        "Visit Prahlada Varada Narasimha (Lower Ahobilam)",
        "Evening Katha"
      ]
    },
    {
      day: "Day 3",
      date: "Sunday, Nov 17",
      title: "Upper Ahobilam Trek",
      details: [
        "Early morning trek to Ugra Stambham",
        "Darshan of Jwala, Malola, and Kroda Narasimha",
        "Dip in Bhavanashini River",
        "Visit Prahlada Mettu (School)"
      ]
    },
    {
      day: "Day 4",
      date: "Monday, Nov 18",
      title: "Pavana & Bhargava",
      details: [
        "Jeep ride to Pavana Narasimha",
        "Visit Bhargava Narasimha",
        "Return journey to Cuddapah",
        "Board train back to Mumbai"
      ]
    }
  ];

  return (
    <section className="section itinerary-section" id="itinerary">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">The Journey</span>
          <h2>Yatra Itinerary</h2>
        </div>

        <div className="timeline">
          {schedule.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="timeline-item"
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="day-badge">{item.day}</div>
                <div className="date-info">
                  <Calendar size={16} />
                  <span>{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <ul className="schedule-details">
                  {item.details.map((detail, i) => (
                    <li key={i}>
                      <Clock size={14} className="icon-clock" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .itinerary-section {
          background-color: var(--color-white);
        }

        .section-header {
          text-align: center;
          margin-bottom: var(--spacing-lg);
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: var(--spacing-md) 0;
        }

        .timeline::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          width: 2px;
          height: 100%;
          background: var(--color-sand);
          transform: translateX(-50%);
        }

        .timeline-item {
          position: relative;
          margin-bottom: var(--spacing-lg);
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .timeline-marker {
          position: absolute;
          left: 50%;
          top: 0;
          width: 16px;
          height: 16px;
          background: var(--color-saffron);
          border: 4px solid var(--color-white);
          border-radius: 50%;
          transform: translateX(-50%);
          z-index: 2;
          box-shadow: 0 0 0 4px rgba(230, 149, 50, 0.2);
        }

        .timeline-content {
          width: 45%;
          background: var(--color-cream);
          padding: var(--spacing-md);
          border-radius: 12px;
          position: relative;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .timeline-item:nth-child(odd) .timeline-content {
          margin-right: auto;
          text-align: left;
        }

        .timeline-item:nth-child(even) .timeline-content {
          margin-left: auto;
          text-align: left;
        }

        .day-badge {
          display: inline-block;
          background: var(--color-forest-green);
          color: var(--color-white);
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
          text-transform: uppercase;
        }

        .date-info {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--color-text-light);
          font-size: 0.9rem;
          margin-bottom: var(--spacing-xs);
        }

        .timeline-content h3 {
          margin-bottom: var(--spacing-sm);
          color: var(--color-charcoal);
        }

        .schedule-details li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 12px;
          color: var(--color-text-main);
        }

        .icon-clock {
          color: var(--color-saffron);
          flex-shrink: 0;
          margin-top: 3px;
        }

        @media (max-width: 768px) {
          .timeline::before {
            left: 20px;
          }
          
          .timeline-item {
            justify-content: flex-start;
          }

          .timeline-marker {
            left: 20px;
          }

          .timeline-content {
            width: calc(100% - 60px);
            margin-left: 60px !important;
            text-align: left !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Itinerary;
