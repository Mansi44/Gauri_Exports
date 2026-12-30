import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, RefreshCw, Info } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, BRASS_DECOR_SUBCATEGORIES, PRODUCTS_DATA } from '../data/content';
import { submitEnquiry, FORMSUBMIT_RECIPIENT_EMAIL } from '../services/enquiryService';
import type { EnquiryFormState, ProductCategoryType, BrassDecorSubcategory, SubmissionStatus } from '../types';
import './EnquirySection.css';

interface EnquirySectionProps {
  initialProductName?: string;
  initialCategory?: ProductCategoryType | 'all' | 'custom';
  initialSubcategory?: BrassDecorSubcategory | 'all';
}

export const EnquirySection: React.FC<EnquirySectionProps> = ({
  initialProductName = '',
  initialCategory = 'all',
  initialSubcategory = 'all',
}) => {
  const [formData, setFormData] = useState<EnquiryFormState>({
    fullName: '',
    email: '',
    interestCategory: initialCategory,
    decorSubcategory: initialSubcategory,
    quantity: '1',
    message: '',
    company: '',
    country: '',
    productName: initialProductName,
  });

  // Anti-spam honeypot (kept hidden from human visitors)
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [submittedSnapshot, setSubmittedSnapshot] = useState<EnquiryFormState | null>(null);

  // Derive available subcategories present in data
  const availableSubcategories = BRASS_DECOR_SUBCATEGORIES.filter((sub) =>
    PRODUCTS_DATA.some((p) => p.category === 'brass-decor' && p.subcategory === sub.id)
  );

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.interestCategory) {
      newErrors.interestCategory = 'Please select a product category.';
    }

    if (!formData.quantity.trim()) {
      newErrors.quantity = 'Please select or enter the estimated quantity.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your project or inquiry.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'interestCategory' && value !== 'brass-decor') {
        next.decorSubcategory = 'all';
      }
      return next;
    });

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmissionStatus('submitting');
    setServerMessage('');

    const result = await submitEnquiry(formData, honeypot);

    if (result.success) {
      setSubmissionStatus('success');
      setServerMessage(result.message);
      setSubmittedSnapshot({ ...formData });
    } else {
      setSubmissionStatus('error');
      setServerMessage(result.message);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      interestCategory: 'all',
      decorSubcategory: 'all',
      quantity: '1',
      message: '',
      company: '',
      country: '',
      productName: '',
    });
    setHoneypot('');
    setErrors({});
    setSubmissionStatus('idle');
    setServerMessage('');
    setSubmittedSnapshot(null);
  };

  const formatCategoryDisplay = (item: EnquiryFormState) => {
    if (item.productName) return item.productName;
    if (item.interestCategory === 'bathtubs') return 'Luxury Bathtubs';
    if (item.interestCategory === 'wash-basins') return 'Wash Basins';
    if (item.interestCategory === 'brass-decor') {
      if (item.decorSubcategory && item.decorSubcategory !== 'all') {
        const sub = BRASS_DECOR_SUBCATEGORIES.find((s) => s.id === item.decorSubcategory);
        return `Brass Décor · ${sub?.label || item.decorSubcategory}`;
      }
      return 'Brass Décor (All Collections)';
    }
    if (item.interestCategory === 'all') return 'Full Architectural Catalogue';
    return 'Custom Architectural Requirement';
  };

  return (
    <section id="quote" className="enquiry-section" aria-labelledby="enquiry-heading">
      <div className="site-container">
        <div className="enquiry-layout">
          {/* Left Column: Direct Contact & Information */}
          <div className="enquiry-info-pane">
            <span className="eyebrow">Customer & Trade Inquiries</span>
            <h2 id="enquiry-heading" className="enquiry-title font-serif">
              Request a Quotation
            </h2>
            <span className="accent-line" aria-hidden="true"></span>
            <p className="enquiry-lead">
              Interested in our freestanding bathtubs, artisan wash basins, or decorative brassware?
              Complete the form below to receive product dimensions, finish options, and tailored
              quotations routed directly to our export desk.
            </p>

            <div className="contact-details-box">
              <h4 className="contact-box-title">Contact Channels</h4>
              <p className="contact-box-disclaimer">
                The following direct contact details are placeholders pending official company verification:
              </p>

              <div className="contact-row">
                <Mail size={16} className="contact-icon" aria-hidden="true" />
                <span className="contact-val">{CONTACT_PLACEHOLDERS.email}</span>
              </div>

              <div className="contact-row">
                <Phone size={16} className="contact-icon" aria-hidden="true" />
                <span className="contact-val">{CONTACT_PLACEHOLDERS.phonePlaceholder}</span>
              </div>

              <div className="contact-row">
                <MapPin size={16} className="contact-icon" aria-hidden="true" />
                <span className="contact-val">{CONTACT_PLACEHOLDERS.addressPlaceholder}</span>
              </div>
            </div>

            <div className="submission-channel-box">
              <div className="channel-box-header">
                <Info size={16} className="channel-box-icon" aria-hidden="true" />
                <strong>Direct Enquiry Dispatch</strong>
              </div>
              <p className="channel-box-body">
                Form submissions are dispatched directly to our sales inbox (<code>{FORMSUBMIT_RECIPIENT_EMAIL}</code>)
                via FormSubmit service integration with built-in spam protection.
              </p>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="enquiry-form-pane">
            <div className="form-card">
              {submissionStatus === 'success' && submittedSnapshot ? (
                <div className="submission-success" role="status" aria-live="polite">
                  <CheckCircle2 size={44} className="success-icon" />
                  <h3 className="success-heading font-serif">Inquiry Submitted</h3>
                  <p className="success-summary">
                    Thank you, <strong>{submittedSnapshot.fullName}</strong>. Your quotation request for{' '}
                    <strong>{formatCategoryDisplay(submittedSnapshot)}</strong>{' '}
                    (Quantity: {submittedSnapshot.quantity}) has been submitted successfully.
                  </p>

                  <div className="success-data-box">
                    <p><strong>Contact Email:</strong> {submittedSnapshot.email}</p>
                    {submittedSnapshot.company && <p><strong>Company:</strong> {submittedSnapshot.company}</p>}
                    {submittedSnapshot.country && <p><strong>Destination:</strong> {submittedSnapshot.country}</p>}
                    <p><strong>Message / Notes:</strong> {submittedSnapshot.message}</p>
                  </div>

                  <p className="delivery-note">
                    {serverMessage || 'Your enquiry has been dispatched. Our team will review your specifications and follow up at your provided email.'}
                  </p>

                  <div className="success-actions">
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={handleReset}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-head">
                    <h3 className="form-head-title font-serif">Project & Quote Form</h3>
                    <p className="form-head-sub">
                      Fields marked with <span className="req-star">*</span> are required.
                    </p>
                  </div>

                  {/* Submission Error Banner */}
                  {submissionStatus === 'error' && (
                    <div className="form-error-banner" role="alert">
                      <AlertCircle size={18} className="error-banner-icon" aria-hidden="true" />
                      <div className="error-banner-text">
                        <strong>Submission Issue:</strong> {serverMessage || 'We were unable to deliver your inquiry. Please verify your connection or retry.'}
                      </div>
                    </div>
                  )}

                  {/* Honeypot Spam Protection Field - Hidden from humans */}
                  <div className="form-honeypot" aria-hidden="true">
                    <label htmlFor="_form_honeypot_field">Leave this field blank</label>
                    <input
                      type="text"
                      id="_form_honeypot_field"
                      name="_form_honeypot_field"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Name & Email (Required) */}
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="fullName" className="field-label">
                        Full Name <span className="req-star">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        className={`field-input ${errors.fullName ? 'has-error' : ''}`}
                        placeholder="e.g. Sarah Jenkins"
                        value={formData.fullName}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                        aria-required="true"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      />
                      {errors.fullName && (
                        <span id="fullName-error" className="field-error-text">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="email" className="field-label">
                        Email Address <span className="req-star">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className={`field-input ${errors.email ? 'has-error' : ''}`}
                        placeholder="e.g. sarah@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <span id="email-error" className="field-error-text">
                          {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product Category & Quantity (Required) */}
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="interestCategory" className="field-label">
                        Product Category <span className="req-star">*</span>
                      </label>
                      <select
                        id="interestCategory"
                        name="interestCategory"
                        className={`field-select ${errors.interestCategory ? 'has-error' : ''}`}
                        value={formData.interestCategory}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                        aria-required="true"
                      >
                        <option value="bathtubs">Luxury Bathtubs</option>
                        <option value="wash-basins">Wash Basins</option>
                        <option value="brass-decor">Brass Décor</option>
                        <option value="all">Multiple / Full Portfolio</option>
                        <option value="custom">Custom Architectural Requirement</option>
                      </select>
                      {errors.interestCategory && (
                        <span className="field-error-text">{errors.interestCategory}</span>
                      )}
                    </div>

                    <div className="form-field">
                      <label htmlFor="quantity" className="field-label">
                        Estimated Quantity <span className="req-star">*</span>
                      </label>
                      <select
                        id="quantity"
                        name="quantity"
                        className={`field-select ${errors.quantity ? 'has-error' : ''}`}
                        value={formData.quantity}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                        aria-required="true"
                      >
                        <option value="1">1 Unit (Residential / Specimen)</option>
                        <option value="2-5">2 – 5 Units</option>
                        <option value="6-20">6 – 20 Units</option>
                        <option value="20+">20+ Units (Commercial / Hospitality)</option>
                      </select>
                      {errors.quantity && (
                        <span className="field-error-text">{errors.quantity}</span>
                      )}
                    </div>
                  </div>

                  {/* Décor Subcategory Selector (Appears when Brass Décor is selected) */}
                  {formData.interestCategory === 'brass-decor' && (
                    <div className="form-field">
                      <label htmlFor="decorSubcategory" className="field-label">
                        Brass Décor Subcategory <span className="opt-tag">(Optional)</span>
                      </label>
                      <select
                        id="decorSubcategory"
                        name="decorSubcategory"
                        className="field-select"
                        value={formData.decorSubcategory || 'all'}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                      >
                        <option value="all">All Brass Décor Items</option>
                        {availableSubcategories.map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            {sub.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Optional: Specific Product Name */}
                  {formData.productName && (
                    <div className="form-field">
                      <label htmlFor="productName" className="field-label">
                        Selected Product Reference <span className="opt-tag">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="productName"
                        name="productName"
                        className="field-input"
                        value={formData.productName}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                      />
                    </div>
                  )}

                  {/* Optional: Company & Country */}
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="company" className="field-label">
                        Company / Design Firm <span className="opt-tag">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        className="field-input"
                        placeholder="e.g. Jenkins Studio"
                        value={formData.company}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                      />
                    </div>

                    <div className="form-field">
                      <label htmlFor="country" className="field-label">
                        Country / City <span className="opt-tag">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        className="field-input"
                        placeholder="e.g. United Kingdom"
                        value={formData.country}
                        onChange={handleChange}
                        disabled={submissionStatus === 'submitting'}
                      />
                    </div>
                  </div>

                  {/* Message (Required) */}
                  <div className="form-field">
                    <label htmlFor="message" className="field-label">
                      Message / Requirements <span className="req-star">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className={`field-textarea ${errors.message ? 'has-error' : ''}`}
                      placeholder="Please mention preferred finish (e.g., polished brass, hammered copper), timeline, or specific project requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      disabled={submissionStatus === 'submitting'}
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    ></textarea>
                    {errors.message && (
                      <span id="message-error" className="field-error-text">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary form-submit-btn"
                    disabled={submissionStatus === 'submitting'}
                  >
                    {submissionStatus === 'submitting' ? (
                      <>
                        <RefreshCw size={15} className="spinner-icon" aria-hidden="true" />
                        Transmitting Quotation Request...
                      </>
                    ) : (
                      <>
                        <Send size={15} aria-hidden="true" />
                        Submit Quotation Request
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
