import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>IYS Ahobilam Yatra</h3>
                        <p>ISKCON Chowpatty Youth Services</p>
                        <p className="tagline">Journey Within.</p>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#about">About</a></li>
                            <li><a href="#itinerary">Itinerary</a></li>
                            <li><a href="#logistics">Logistics</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <ul>
                            <li>
                                <Phone size={16} />
                                <span>+91 98765 43210</span>
                            </li>
                            <li>
                                <Mail size={16} />
                                <span>iys@iskconchowpatty.com</span>
                            </li>
                            <li>
                                <MapPin size={16} />
                                <span>Sri Sri Radha Gopinath Mandir, Chowpatty, Mumbai</span>
                            </li>
                        </ul>
                        <div className="social-icons">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Facebook size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 ISKCON Chowpatty IYS. All rights reserved.</p>
                    <p>Made with devotion.</p>
                </div>
            </div>

            <style>{`
        .footer-section {
          background-color: var(--color-forest-green);
          color: var(--color-white);
          padding: var(--spacing-lg) 0 var(--spacing-md);
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1.5fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }

        .footer-brand h3 {
          color: var(--color-saffron);
          margin-bottom: var(--spacing-xs);
        }

        .footer-brand p {
          color: var(--color-sand);
          margin-bottom: 4px;
        }

        .tagline {
          font-style: italic;
          opacity: 0.8;
          margin-top: var(--spacing-sm);
        }

        .footer-links h4, .footer-contact h4 {
          color: var(--color-saffron);
          margin-bottom: var(--spacing-sm);
          font-size: 1.1rem;
        }

        .footer-links ul li {
          margin-bottom: 8px;
        }

        .footer-links a {
          color: var(--color-sand);
          transition: color 0.2s;
        }

        .footer-links a:hover {
          color: var(--color-white);
        }

        .footer-contact ul li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 12px;
          color: var(--color-sand);
        }

        .social-icons {
          display: flex;
          gap: 16px;
          margin-top: var(--spacing-sm);
        }

        .social-icons a {
          color: var(--color-white);
          opacity: 0.8;
          transition: opacity 0.2s;
        }

        .social-icons a:hover {
          opacity: 1;
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: var(--spacing-md);
          text-align: center;
          font-size: 0.9rem;
          color: rgba(255,255,255,0.6);
          display: flex;
          justify-content: space-between;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .footer-contact ul li {
            justify-content: center;
          }

          .social-icons {
            justify-content: center;
          }

          .footer-bottom {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
