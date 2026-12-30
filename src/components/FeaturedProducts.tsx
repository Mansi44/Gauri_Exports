import React, { useState } from 'react';
import { Eye, MessageSquare, Bath, Droplets, Sparkles, Filter } from 'lucide-react';
import { PRODUCTS_DATA, BRASS_DECOR_SUBCATEGORIES } from '../data/content';
import type { Product, ProductCategoryType, BrassDecorSubcategory } from '../types';
import './FeaturedProducts.css';

interface FeaturedProductsProps {
  activeCategory: ProductCategoryType | 'all';
  activeSubcategory: BrassDecorSubcategory | 'all';
  onSelectCategory: (category: ProductCategoryType | 'all') => void;
  onSelectSubcategory: (subcategory: BrassDecorSubcategory | 'all') => void;
  onViewDetails: (product: Product) => void;
  onEnquireProduct: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  activeCategory,
  activeSubcategory,
  onSelectCategory,
  onSelectSubcategory,
  onViewDetails,
  onEnquireProduct,
}) => {
  // Track image load errors by product ID so we can display a clean SVG fallback
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Data-driven subcategories: derive only subcategories actually present in the catalogue
  const availableSubcategories = BRASS_DECOR_SUBCATEGORIES.filter((sub) =>
    PRODUCTS_DATA.some((p) => p.category === 'brass-decor' && p.subcategory === sub.id)
  );

  // Filter products by main category and optional subcategory
  const filteredProducts = PRODUCTS_DATA.filter((product) => {
    if (activeCategory !== 'all' && product.category !== activeCategory) {
      return false;
    }
    if (
      activeCategory === 'brass-decor' &&
      activeSubcategory !== 'all' &&
      product.subcategory !== activeSubcategory
    ) {
      return false;
    }
    return true;
  });

  const getFallbackIcon = (category: ProductCategoryType) => {
    switch (category) {
      case 'bathtubs':
        return <Bath size={36} className="fallback-icon" aria-hidden="true" />;
      case 'wash-basins':
        return <Droplets size={36} className="fallback-icon" aria-hidden="true" />;
      case 'brass-decor':
      default:
        return <Sparkles size={36} className="fallback-icon" aria-hidden="true" />;
    }
  };

  return (
    <section id="catalogue" className="catalogue-section" aria-labelledby="catalogue-heading">
      {/* Anchor targets for direct navigation */}
      <div id="bathtubs" className="scroll-anchor" aria-hidden="true"></div>
      <div id="wash-basins" className="scroll-anchor" aria-hidden="true"></div>
      <div id="brass-decor" className="scroll-anchor" aria-hidden="true"></div>

      <div className="site-container">
        {/* Section Header */}
        <div className="catalogue-header">
          <span className="eyebrow">Product Catalogue</span>
          <h2 id="catalogue-heading" className="catalogue-title font-serif">
            Our Handcrafted Collections
          </h2>
          <span className="accent-line accent-line-center" aria-hidden="true"></span>
          <p className="catalogue-subtitle">
            Explore our freestanding metal bathtubs, artisan wash basins, and handcrafted brass
            decorative objects. Custom dimensions, rim styles, and patinas available upon inquiry.
          </p>

          {/* Main Category Filters (All, Luxury Bathtubs, Wash Basins, Brass Décor) */}
          <div className="catalogue-filters" role="tablist" aria-label="Filter products by main category">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`filter-tab ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => {
                onSelectCategory('all');
                onSelectSubcategory('all');
              }}
            >
              All Products ({PRODUCTS_DATA.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'bathtubs'}
              className={`filter-tab ${activeCategory === 'bathtubs' ? 'is-active' : ''}`}
              onClick={() => {
                onSelectCategory('bathtubs');
                onSelectSubcategory('all');
              }}
            >
              Luxury Bathtubs
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'wash-basins'}
              className={`filter-tab ${activeCategory === 'wash-basins' ? 'is-active' : ''}`}
              onClick={() => {
                onSelectCategory('wash-basins');
                onSelectSubcategory('all');
              }}
            >
              Wash Basins
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'brass-decor'}
              className={`filter-tab ${activeCategory === 'brass-decor' ? 'is-active' : ''}`}
              onClick={() => onSelectCategory('brass-decor')}
            >
              Brass Décor
            </button>
          </div>

          {/* Subcategory Filter Bar (Visible when Brass Décor is active) */}
          {activeCategory === 'brass-decor' && availableSubcategories.length > 0 && (
            <div className="subcategory-filter-wrapper" role="region" aria-label="Brass Décor Subcategories">
              <div className="subcategory-filter-header">
                <Filter size={13} className="subcat-filter-icon" aria-hidden="true" />
                <span className="subcat-filter-label">Décor Subcategories:</span>
              </div>
              <div className="subcategory-pills" role="tablist" aria-label="Brass Décor Subcategory Filters">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSubcategory === 'all'}
                  className={`subcat-pill ${activeSubcategory === 'all' ? 'is-active' : ''}`}
                  onClick={() => onSelectSubcategory('all')}
                >
                  All Décor
                </button>
                {availableSubcategories.map((sub) => {
                  const count = PRODUCTS_DATA.filter(
                    (p) => p.category === 'brass-decor' && p.subcategory === sub.id
                  ).length;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSubcategory === sub.id}
                      className={`subcat-pill ${activeSubcategory === sub.id ? 'is-active' : ''}`}
                      onClick={() => onSelectSubcategory(sub.id)}
                    >
                      {sub.label} ({count})
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Product Cards Grid */}
        <div className="catalogue-grid">
          {filteredProducts.map((product) => {
            const hasImageFailed = failedImages[product.id];

            return (
              <article key={product.id} className="catalog-card">
                {/* Image Media with Fallback */}
                <div
                  className="card-media"
                  onClick={() => onViewDetails(product)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View details for ${product.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onViewDetails(product);
                    }
                  }}
                >
                  {!hasImageFailed ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="card-image"
                      loading="lazy"
                      onError={() => handleImageError(product.id)}
                    />
                  ) : (
                    <div className="card-image-fallback">
                      {getFallbackIcon(product.category)}
                      <span className="fallback-category">{product.categoryLabel}</span>
                    </div>
                  )}

                  {product.badge && (
                    <span className="card-badge">{product.badge}</span>
                  )}

                  <div className="card-media-overlay" aria-hidden="true">
                    <span className="quick-view-hint">
                      <Eye size={14} /> Quick View
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-category-label">
                      {product.subcategoryLabel
                        ? `${product.categoryLabel} · ${product.subcategoryLabel}`
                        : product.categoryLabel}
                    </span>
                    <span className="card-material-tag">{product.material}</span>
                  </div>

                  <h3 className="card-title">
                    <button
                      type="button"
                      className="card-title-link"
                      onClick={() => onViewDetails(product)}
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="card-desc">{product.shortDescription}</p>

                  <div className="card-finishes-preview">
                    <span className="finishes-label">Available Finishes:</span>
                    <span className="finishes-text">{product.finishOptions.join(' · ')}</span>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn btn-outline card-action-btn"
                      onClick={() => onViewDetails(product)}
                    >
                      <Eye size={14} aria-hidden="true" />
                      Details
                    </button>

                    <button
                      type="button"
                      className="btn btn-brass card-action-btn"
                      onClick={() => onEnquireProduct(product)}
                    >
                      <MessageSquare size={14} aria-hidden="true" />
                      Inquire
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products-notice">
            <p>No products match the selected category filter.</p>
            <button
              type="button"
              className="btn btn-outline-brass"
              onClick={() => {
                onSelectCategory('all');
                onSelectSubcategory('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
