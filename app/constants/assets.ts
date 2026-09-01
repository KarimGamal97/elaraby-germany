/**
 * ElAraby Asset Path Constants
 *
 * Imports assets from ~/assets/
 */

// Core Images
import logoImg from '~/assets/logo.svg'
import heroImg from '~/assets/hero.png'
import aboutImg from '~/assets/about.png'
import valuesImg from '~/assets/values.png'

// Brand Logos
import hellerLogo from '~/assets/heller-logo.svg'
import kajitoLogo from '~/assets/kajito-logo.svg'
import tornadoLogo from '~/assets/tornado-logo.svg'

// UI & General Icons
import emailIcon from '~/assets/email.svg'
import mailIcon from '~/assets/mail.svg'
import phoneIcon from '~/assets/phone.svg'
import whatsappIcon from '~/assets/whatsapp.svg'
import calendarIcon from '~/assets/calendar.svg'
import arrowIcon from '~/assets/arrow.svg'
import backArrowIcon from '~/assets/back-arrow.svg'
import closeIcon from '~/assets/close.svg'
import cookieIcon from '~/assets/cookie.svg'
import locationIcon from '~/assets/location.svg'
import globeIcon from '~/assets/globe.svg'
import employeesIcon from '~/assets/employees.svg'
import factoryIcon from '~/assets/factory.svg'
import archiveIcon from '~/assets/archive.svg'

// Social Media Icons
import linkedinIcon from '~/assets/linkedin.svg'
import facebookIcon from '~/assets/facebook.svg'
import instagramIcon from '~/assets/instagram.svg'
import twitterIcon from '~/assets/twitter.svg'
import youtubeIcon from '~/assets/youtube.svg'
import tiktokIcon from '~/assets/tiktok.svg'

export const LOGO = {
  default: logoImg,
  white: logoImg,
} as const

export const HERO = {
  background: heroImg,
} as const

export const ABOUT = {
  background: aboutImg,
} as const

export const VALUES = {
  background: valuesImg,
} as const

export const BRANDS = {
  heller: hellerLogo,
  kajito: kajitoLogo,
  tornado: tornadoLogo,
} as const

export const ICONS = {
  email: emailIcon,
  mail: mailIcon,
  phone: phoneIcon,
  whatsapp: whatsappIcon,
  calendar: calendarIcon,
  arrow: arrowIcon,
  backArrow: backArrowIcon,
  close: closeIcon,
  cookie: cookieIcon,
  location: locationIcon,
  globe: globeIcon,
  employees: employeesIcon,
  factory: factoryIcon,
  archive: archiveIcon,
} as const

export const SOCIAL = {
  linkedin: linkedinIcon,
  facebook: facebookIcon,
  instagram: instagramIcon,
  twitter: twitterIcon,
  youtube: youtubeIcon,
  tiktok: tiktokIcon,
} as const
