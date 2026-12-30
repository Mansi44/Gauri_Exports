import React from 'react';
import { ArrowUp, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, BRASS_DECOR_SUBCATEGORIES, PRODUCTS_DATA } from '../data/content';
import type { ProductCategoryType, BrassDecorSubcategory } from '../types';
import './Footer.css';

interface FooterProps {
  onSelectCategory?: (category: ProductCategoryType, subcategory?: BrassDecorSubcategory | 'all') => void;
  onOpenQuote?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenQuote }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: ProductCategoryType, subcategory?: BrassDecorSubcategory | 'all') => {
    if (onSelectCategory) {
      onSelectCategory(category, subcategory ?? 'all');
    }
    const el = document.getElementById(category) || document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const availableSubcategories = BRASS_DECOR_SUBCATEGORIES.filter((sub) =>
    PRODUCTS_DATA.some((p) => p.category === 'brass-decor' && p.subcategory === sub.id)
  );

  return (
    <footer id="contact-us" className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col-brand">
            <a href="#home" className="footer-wordmark">
              <span className="footer-title">GAURI EXPORTS</span>
              <span className="footer-subtitle">Bathtubs · Basins · Brass Décor</span>
            </a>

            <p className="footer-brand-desc">
              Manufacturer and exporter of handcrafted copper and brass freestanding bathtubs,
              artisan wash basins, and architectural decorative brassware for luxury residential and
              hospitality projects worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li>
                <a href="#home" className="footer-link">
                  Home
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link footer-btn-link"
                  onClick={() => handleCategoryClick('bathtubs')}
                >
                  Luxury Bathtubs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link footer-btn-link"
                  onClick={() => handleCategoryClick('wash-basins')}
                >
                  Wash Basins
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link footer-btn-link"
                  onClick={() => handleCategoryClick('brass-decor', 'all')}
                >
                  Brass Décor
                </button>
              </li>
              <li>
                <a href="#about-us" className="footer-link">
                  About Us
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link footer-btn-link"
                  onClick={onOpenQuote}
                >
                  Request a Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Core Metal Offerings & Subcategories */}
          <div className="footer-col">
            <h4 className="footer-col-title">Brass Décor Collections</h4>
            <ul className="footer-links-list">
              {availableSubcategories.map((sub) => (
                <li key={sub.id}>
                  <button
                    type="button"
                    className="footer-link footer-btn-link"
                    onClick={() => handleCategoryClick('brass-decor', sub.id)}
                  >
                    {sub.label}
                  </button>
                </li>
              ))}
              <li>
                <span className="footer-spec-item">Custom Sizing & Patinas Available</span>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Us</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <Mail size={16} className="footer-contact-icon" aria-hidden="true" />
                <span className="footer-contact-text">{CONTACT_PLACEHOLDERS.email}</span>
              </div>

              <div className="footer-contact-item">
                <Phone size={16} className="footer-contact-icon" aria-hidden="true" />
                <span className="footer-contact-text">{CONTACT_PLACEHOLDERS.phonePlaceholder}</span>
              </div>

              <div className="footer-contact-item">
                <MapPin size={16} className="footer-contact-icon" aria-hidden="true" />
                <span className="footer-contact-text">{CONTACT_PLACEHOLDERS.addressPlaceholder}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top */}
        <div className="footer-bottom">
          <div className="footer-legal">
            <p className="copyright-text">
              © 2026 Gauri Exports. All rights reserved.
            </p>
            <p className="disclaimer-text">
              Note: Contact details and product specifications shown are placeholders pending final
              business verification.
            </p>
          </div>

          <button
            type="button"
            className="back-to-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
          >
            <span>Top</span>
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
