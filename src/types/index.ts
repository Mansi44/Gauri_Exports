export type ProductCategoryType = 'bathtubs' | 'wash-basins' | 'brass-decor';

export type BrassDecorSubcategory =
  | 'decorative-mirrors'
  | 'hanging-lamps'
  | 'vases-urns'
  | 'bowls-centrepieces'
  | 'sculptures-objects';

export interface BrassDecorSubcategoryMeta {
  id: BrassDecorSubcategory;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategoryType;
  categoryLabel: string;
  subcategory?: BrassDecorSubcategory;
  subcategoryLabel?: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  material: string;
  finishOptions: string[];
  dimensionsPlaceholder: string;
  weightPlaceholder: string;
  leadTimePlaceholder: string;
  imageUrl: string;
  badge?: string;
  featured: boolean;
}

export interface EnquiryFormState {
  fullName: string;
  email: string;
  interestCategory: ProductCategoryType | 'all' | 'custom';
  decorSubcategory?: BrassDecorSubcategory | 'all';
  quantity: string;
  message: string;
  company?: string;
  country?: string;
  productName?: string;
}

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface SubmissionResponse {
  success: boolean;
  message: string;
  needsActivation?: boolean;
}

export interface ContactInfoPlaceholder {
  division: string;
  email: string;
  phonePlaceholder: string;
  addressPlaceholder: string;
}
