/**
 * Site configuration — the ONLY file to edit when starting a new project.
 * Everything SEO-related (meta tags, Open Graph, schema.org, sitemap, robots.txt) reads from here.
 */

export type BusinessType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Dentist'
  | 'MedicalClinic'
  | 'BeautySalon'
  | 'HairSalon'
  | 'Restaurant'
  | 'CafeOrCoffeeShop'
  | 'RealEstateAgent'
  | 'Hotel'
  | 'LodgingBusiness'
  | 'HomeAndConstructionBusiness'
  | 'GeneralContractor'
  | 'EducationalOrganization'
  | 'ExerciseGym'
  | 'SportsActivityLocation'
  | 'LegalService'
  | 'Attorney'
  | 'SoftwareApplication';

export const site = {
  /** Brand name, used in titles and schema.org */
  name: 'Brand Name',
  /** Production URL without trailing slash */
  url: 'https://example.netlify.app',
  /** Title pattern: %s is replaced with the page title */
  titleTemplate: '%s — Brand Name',
  /** Default title for the home page */
  defaultTitle: 'Brand Name — short value proposition',
  /** Default meta description (140–160 characters) */
  description:
    'Short description of the business: what it does, for whom and where. Keep it between 140 and 160 characters.',
  /** HTML lang attribute */
  lang: 'en',
  /** Open Graph locale */
  locale: 'en_US',
  /** Default social preview image (1200×630), path inside /public */
  ogImage: '/og-default.png',
  /** Theme color for mobile browsers */
  themeColor: '#111111',
  /** Paths that get noindex and are excluded from the sitemap */
  noindexPaths: ['/thanks', '/404'],

  /** Business info for schema.org. Remove fields you don't need. */
  business: {
    type: 'LocalBusiness' as BusinessType,
    legalName: 'Brand Name',
    phone: '+00 000 000 00 00',
    email: 'hello@example.com',
    priceRange: '€€',
    address: {
      street: 'Street 1',
      city: 'City',
      region: '',
      postalCode: '00000',
      country: 'TR', // ISO country code
    },
    geo: {
      lat: 0,
      lng: 0,
    },
    /** schema.org opening hours, e.g. 'Mo-Fr 09:00-19:00' */
    openingHours: ['Mo-Fr 09:00-19:00', 'Sa 10:00-16:00'],
  },

  /** Social profiles (used in footer and schema.org sameAs) */
  social: {
    instagram: '',
    facebook: '',
    telegram: '',
    whatsapp: '',
    linkedin: '',
  },
};

export type Site = typeof site;
