export type PhotoAspect = 'landscape' | 'portrait';

export type CollectionEra = 'modern' | 'vintage';

export interface EditorialImage {
  src: string;
  alt: string;
  caption: string;
  aspect: PhotoAspect;
  width: number;
  height: number;
  objectPosition?: string;
}

export interface EditorialSpec {
  label: string;
  value: string;
}

export interface EditorialVehicle {
  id: string;
  name: string;
  era: CollectionEra;
  generation: string;
  modelYear: string;
  shortDescription: string;
  history: string;
  exteriorDesign: string;
  interiorCraftsmanship: string;
  heroImage: EditorialImage;
  interiorImage?: EditorialImage;
  additionalImages: EditorialImage[];
  specs: EditorialSpec[];
  relatedIds: string[];
}

export interface InteriorStudy {
  id: string;
  plateNumber: string;
  title: string;
  vehicleLabel: string;
  focusArea: string;
  materials: string[];
  description: string;
  image: EditorialImage;
}

export interface DetailStudy {
  id: string;
  plateNumber: string;
  category: string;
  title: string;
  caption: string;
  description: string;
  image: EditorialImage;
}

export interface HeritageMilestone {
  year: string;
  model: string;
  chassis: string;
  headline: string;
  significance: string;
  description: string;
  image: EditorialImage;
}
