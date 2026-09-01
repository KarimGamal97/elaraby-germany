/**
 * ElAraby Route Constants
 * Centralized route names. Match these to the Nuxt pages directory.
 */

export const ROUTES = {
  HOME: 'index',
  ABOUT: 'about-us',
  BLOGS: 'blogs',
  CONTACT: 'contact',
  PRIVACY: 'privacy-policy',
  COOKIE: 'cookie-policy',
  IMPRINT: 'imprint',
  CAREERS: 'careers',
  ACCESSIBILITY: 'accessibility-statement',
  TERMS: 'terms-of-use',
  NEWS: 'media-centre',
  FAQS: 'faqs',
  B2B_PORTAL: 'b2b-portal',
} as const

export type RouteName = (typeof ROUTES)[keyof typeof ROUTES]
