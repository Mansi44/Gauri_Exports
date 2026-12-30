import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { BRASS_DECOR_SUBCATEGORIES, PRODUCTS_DATA } from '../data/content';
import type { ProductCategoryType, BrassDecorSubcategory } from '../types';
import './Navbar.css';

interface NavbarProps {
  onSelectCategory?: (category: ProductCategoryType, subcategory?: BrassDecorSubcategory | 'all') => void;
  onOpenQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSelectCategory, onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDecorExpanded, setMobileDecorExpanded] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
    setMobileDecorExpanded(false);
  };

  // Only show subcategories for products actually present in the catalogue
  const availableSubcategories = BRASS_DECOR_SUBCATEGORIES.filter((sub) =>
    PRODUCTS_DATA.some((p) => p.category === 'brass-decor' && p.subcategory === sub.id)
  );

  const handleCategoryNav = (cat: ProductCategoryType, sub?: BrassDecorSubcategory | 'all') => {
    if (onSelectCategory) {
      onSelectCategory(cat, sub ?? 'all');
    }
    closeMenu();
    const el = document.getElementById(cat) || document.getElementById('catalogue');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="site-container header-inner">
        {/* Brand Wordmark */}
        <a href="#home" className="brand-wordmark" onClick={closeMenu}>
          <span className="brand-title">GAURI EXPORTS</span>
          <span className="brand-subtitle">Bathtubs · Basins · Brass Décor</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            <li>
              <a href="#home" className="nav-link">
                Home
              </a>
            </li>

            {/* 1. Luxury Bathtubs */}
            <li>
              <button
                type="button"
                className="nav-link nav-link-btn"
                onClick={() => handleCategoryNav('bathtubs')}
              >
                Bathtubs
              </button>
            </li>

            {/* 2. Wash Basins */}
            <li>
              <button
                type="button"
                className="nav-link nav-link-btn"
                onClick={() => handleCategoryNav('wash-basins')}
              >
                Wash Basins
              </button>
            </li>

            {/* 3. Brass Décor with Dropdown */}
            <li
              className="nav-item-dropdown"
              ref={dropdownRef}
              onMouseEnter={() => setDesktopDropdownOpen(true)}
              onMouseLeave={() => setDesktopDropdownOpen(false)}
            >
              <button
                type="button"
                className="nav-link nav-link-btn dropdown-trigger-btn"
                aria-expanded={desktopDropdownOpen}
                aria-haspopup="true"
                onClick={() => {
                  setDesktopDropdownOpen((prev) => !prev);
                  handleCategoryNav('brass-decor', 'all');
                }}
              >
                Brass Décor
                <ChevronDown
                  size={14}
                  className={`dropdown-chevron ${desktopDropdownOpen ? 'is-flipped' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {desktopDropdownOpen && (
                <ul className="desktop-dropdown-menu" role="menu">
                  <li role="none">
                    <button
                      type="button"
                      role="menuitem"
                      className="dropdown-item dropdown-item-all"
                      onClick={() => handleCategoryNav('brass-decor', 'all')}
                    >
                      All Brass Décor
                    </button>
                  </li>
                  {availableSubcategories.map((sub) => (
                    <li key={sub.id} role="none">
                      <button
                        type="button"
                        role="menuitem"
                        className="dropdown-item"
                        onClick={() => handleCategoryNav('brass-decor', sub.id)}
                      >
                        {sub.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <a href="#about-us" className="nav-link">
                About Us
              </a>
            </li>
            <li>
              <a href="#contact-us" className="nav-link">
                Contact Us
              </a>
            </li>
          </ul>
        </nav>

        {/* Action Button */}
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-brass header-cta"
            onClick={onOpenQuote}
            aria-label="Request a Quote"
          >
            Request a Quote
            <ArrowUpRight size={15} aria-hidden="true" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="site-container mobile-drawer-inner">
          <nav aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              <li>
                <a href="#home" className="mobile-nav-link" onClick={closeMenu}>
                  Home
                </a>
              </li>

              {/* 1. Bathtubs */}
              <li>
                <button
                  type="button"
                  className="mobile-nav-link mobile-nav-btn"
                  onClick={() => handleCategoryNav('bathtubs')}
                >
                  Luxury Bathtubs
                </button>
              </li>

              {/* 2. Wash Basins */}
              <li>
                <button
                  type="button"
                  className="mobile-nav-link mobile-nav-btn"
                  onClick={() => handleCategoryNav('wash-basins')}
                >
                  Wash Basins
                </button>
              </li>

              {/* 3. Brass Décor with Accordion / Expandable Submenu */}
              <li className="mobile-nav-item-expandable">
                <div className="mobile-nav-expand-row">
                  <button
                    type="button"
                    className="mobile-nav-link mobile-nav-btn"
                    onClick={() => handleCategoryNav('brass-decor', 'all')}
                  >
                    Brass Décor
                  </button>
                  <button
                    type="button"
                    className="mobile-expand-toggle"
                    aria-label={mobileDecorExpanded ? 'Collapse Brass Décor categories' : 'Expand Brass Décor categories'}
                    aria-expanded={mobileDecorExpanded}
                    onClick={() => setMobileDecorExpanded(!mobileDecorExpanded)}
                  >
                    <ChevronDown
                      size={18}
                      className={`mobile-chevron ${mobileDecorExpanded ? 'is-flipped' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                {mobileDecorExpanded && (
                  <ul className="mobile-submenu" aria-label="Brass Décor subcategories">
                    <li>
                      <button
                        type="button"
                        className="mobile-subnav-btn"
                        onClick={() => handleCategoryNav('brass-decor', 'all')}
                      >
                        All Brass Décor
                      </button>
                    </li>
                    {availableSubcategories.map((sub) => (
                      <li key={sub.id}>
                        <button
                          type="button"
                          className="mobile-subnav-btn"
                          onClick={() => handleCategoryNav('brass-decor', sub.id)}
                        >
                          {sub.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <a href="#about-us" className="mobile-nav-link" onClick={closeMenu}>
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact-us" className="mobile-nav-link" onClick={closeMenu}>
                  Contact Us
                </a>
              </li>
            </ul>
          </nav>

          <div className="mobile-drawer-footer">
            <button
              type="button"
              className="btn btn-brass"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                closeMenu();
                onOpenQuote();
              }}
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
