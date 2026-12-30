import type { EnquiryFormState, SubmissionResponse } from '../types';
import { BRASS_DECOR_SUBCATEGORIES } from '../data/content';

/**
 * Recipient address configured for FormSubmit.
 * Initial submission requires one-time confirmation sent to this inbox by FormSubmit.
 */
export const FORMSUBMIT_RECIPIENT_EMAIL = 'sehgalmansi4444@gmail.com';
export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_RECIPIENT_EMAIL}`;

/**
 * Resolves a human-readable category string for subject line and email body.
 */
export function getCategoryDisplayName(
  category: string,
  subcategory?: string,
  productName?: string
): string {
  if (productName && productName.trim()) {
    return productName.trim();
  }

  if (category === 'bathtubs') {
    return 'Luxury Bathtubs';
  }

  if (category === 'wash-basins') {
    return 'Wash Basins';
  }

  if (category === 'brass-decor') {
    if (subcategory && subcategory !== 'all') {
      const match = BRASS_DECOR_SUBCATEGORIES.find((s) => s.id === subcategory);
      return match ? `Brass Décor (${match.label})` : `Brass Décor (${subcategory})`;
    }
    return 'Brass Décor';
  }

  if (category === 'all') {
    return 'Multiple Collections / Full Portfolio';
  }

  return 'Custom Architectural Requirement';
}

/**
 * Constructs dynamic subject line:
 * "New Quotation Request | Gauri Exports | [Product Category]"
 */
export function buildEmailSubject(
  category: string,
  subcategory?: string,
  productName?: string
): string {
  const displayCategory = getCategoryDisplayName(category, subcategory, productName);
  return `New Quotation Request | Gauri Exports | ${displayCategory}`;
}

/**
 * Submits enquiry payload to FormSubmit via AJAX JSON endpoint.
 */
export async function submitEnquiry(
  form: EnquiryFormState,
  honeypotValue = ''
): Promise<SubmissionResponse> {
  // If honeypot is populated, bot detected: silent return without sending
  if (honeypotValue) {
    return {
      success: true,
      message: 'Your inquiry has been received.',
    };
  }

  const subject = buildEmailSubject(
    form.interestCategory,
    form.decorSubcategory,
    form.productName
  );

  const categoryDisplay =
    form.interestCategory === 'bathtubs'
      ? 'Luxury Bathtubs'
      : form.interestCategory === 'wash-basins'
      ? 'Wash Basins'
      : form.interestCategory === 'brass-decor'
      ? 'Brass Décor'
      : form.interestCategory === 'all'
      ? 'Full Portfolio'
      : 'Custom Requirement';

  const subcategoryDisplay =
    form.interestCategory === 'brass-decor' && form.decorSubcategory && form.decorSubcategory !== 'all'
      ? BRASS_DECOR_SUBCATEGORIES.find((s) => s.id === form.decorSubcategory)?.label || form.decorSubcategory
      : 'N/A';

  const payload: Record<string, string> = {
    _subject: subject,
    _template: 'table',
    _captcha: 'false', // Disable interactive reCAPTCHA page for AJAX
    'Customer Full Name': form.fullName.trim(),
    'Customer Email': form.email.trim(),
    'Company Name': form.company?.trim() || 'N/A',
    'Destination Country': form.country?.trim() || 'N/A',
    'Product Category': categoryDisplay,
    'Brass Décor Subcategory': subcategoryDisplay,
    'Product Reference': form.productName?.trim() || 'N/A',
    Quantity: form.quantity,
    'Customer Message / Requirements': form.message.trim(),
  };

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage =
        data?.message || `Service responded with status ${response.status}. Please retry.`;
      return {
        success: false,
        message: errorMessage,
      };
    }

    // FormSubmit returns { success: "true", message: "..." } or similar structure
    const isSuccess = data?.success === true || data?.success === 'true' || response.status === 200;
    const isActivationNeeded =
      data?.message?.toLowerCase().includes('activate') ||
      data?.message?.toLowerCase().includes('confirm') ||
      false;

    return {
      success: isSuccess,
      message:
        data?.message ||
        'Your quotation inquiry has been submitted successfully.',
      needsActivation: isActivationNeeded,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Network connection issue. Please verify your connection and try again.',
    };
  }
}
