/**
 * ElAraby Navigation Constants
 *
 * Navigation items are defined here — never hardcoded inside components.
 * i18n keys map to UI-level strings in the locale files.
 */

export interface NavItem {
  /** i18n key for the label */
  labelKey: string
  /** Route name for useLocalePath() or link path */
  routeName: string
  /** External href override (optional) */
  href?: string
  /** Whether this item is external */
  external?: boolean
}

export interface NavCTA {
  labelKey: string
  routeName: string
  variant: 'primary' | 'secondary' | 'ghost'
}

export const navItems: NavItem[] = [
  { labelKey: 'nav.home', routeName: 'index' },
  { labelKey: 'nav.aboutUs', routeName: 'about-us' },
  { labelKey: 'nav.blogs', routeName: 'blogs' },
  { labelKey: 'nav.contactUs', routeName: 'contact' },
]

export const navCTA: NavCTA = {
  labelKey: 'nav.becomePartner',
  routeName: 'partner',
  variant: 'secondary',
}
