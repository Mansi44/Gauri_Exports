import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { AboutUs } from './components/AboutUs';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import type { Product, ProductCategoryType, BrassDecorSubcategory } from './types';
import './App.css';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategoryType | 'all'>('all');
  const [activeSubcategory, setActiveSubcategory] = useState<BrassDecorSubcategory | 'all'>('all');
  const [enquiryPrefill, setEnquiryPrefill] = useState<{
    productName: string;
    category: ProductCategoryType | 'all' | 'custom';
    subcategory?: BrassDecorSubcategory | 'all';
  }>({
    productName: '',
    category: 'all',
    subcategory: 'all',
  });

  const handleOpenQuote = (
    productName = '',
    category: ProductCategoryType | 'all' | 'custom' = 'all',
    subcategory: BrassDecorSubcategory | 'all' = 'all'
  ) => {
    setEnquiryPrefill({ productName, category, subcategory });
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (
    category: ProductCategoryType,
    subcategory: BrassDecorSubcategory | 'all' = 'all'
  ) => {
    setActiveCategory(category);
    setActiveSubcategory(subcategory);
    const catEl = document.getElementById(category) || document.getElementById('catalogue');
    if (catEl) {
      catEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleEnquireProduct = (product: Product) => {
    setSelectedProduct(null);
    handleOpenQuote(product.name, product.category, product.subcategory || 'all');
  };

  return (
    <div className="app-wrapper">
      {/* 1. Simplified Responsive Header with 3 Categories + Brass Décor Dropdown */}
      <Navbar
        onSelectCategory={handleSelectCategory}
        onOpenQuote={() => handleOpenQuote()}
      />

      <main>
        {/* 2. Simplified Hero Section */}
        <Hero onSelectCategory={handleSelectCategory} />

        {/* 3. Product Catalogue with 3 Main Categories + Data-Driven Décor Subcategories */}
        <FeaturedProducts
          activeCategory={activeCategory}
          activeSubcategory={activeSubcategory}
          onSelectCategory={setActiveCategory}
          onSelectSubcategory={setActiveSubcategory}
          onViewDetails={handleViewDetails}
          onEnquireProduct={handleEnquireProduct}
        />

        {/* 4. Concise About Us Section */}
        <AboutUs onOpenQuote={() => handleOpenQuote()} />

        {/* 5. Simplified & Validated Quote Form with Subcategory Support */}
        <EnquirySection
          key={enquiryPrefill.productName || enquiryPrefill.category}
          initialProductName={enquiryPrefill.productName}
          initialCategory={enquiryPrefill.category}
          initialSubcategory={enquiryPrefill.subcategory}
        />
      </main>

      {/* 6. Clean Footer with Category and Subcategory Links */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenQuote={() => handleOpenQuote()}
      />

      {/* Accessible Product Specification Modal */}
      <ProductModal
        key={selectedProduct?.id || 'modal'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={handleEnquireProduct}
      />
    </div>
  );
}

export default App;
