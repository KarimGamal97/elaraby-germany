/**
 * Layout API Data Layer — TypeScript Interfaces
 */

export interface MenuItem {
  id?: number | string
  title: string
  slug: string
}

export interface LanguageItem {
  code?: string
  name?: string
  direction?: 'ltr' | 'rtl'
  flag?: string
  altImage?: string
}

export interface SocialMediaLink {
  name: string
  url: string | null
}

export interface FooterLinkItem {
  id?: number | string
  title: string
  slug: string
  url?: string | null
}

export interface MetaData {
  meta_Title?: string | null
  meta_Description?: string | null
  meta_Keywords?: string | null
  image?: string | null
}

export interface ContactItem {
  label: string
  href?: string | null
}

export interface FooterData {
  socialMediaLinks?: SocialMediaLink[]
  quickLinks?: FooterLinkItem[]
  Legal?: FooterLinkItem[]
  legalLinks?: FooterLinkItem[]
  'Resource&Support'?: FooterLinkItem[]
  resourceAndSupport?: FooterLinkItem[]
  helpLinks?: FooterLinkItem[]
  aboutLinks?: FooterLinkItem[]
  Contact?: ContactItem[]
  locations?: string[] | any[]
  footer_Title?: string | null
  footer_Description?: string | null
  footer_CopyWright?: string | null
  footer_LinkText?: string | null
  footer_LocationText?: string | null
  footer_HelpText?: string | null
  footer_AboutText?: string | null
  footer_Newsletter_Title?: string | null
  footer_NewsLetterPlaceholder?: string | null
  footer_Newsletter_Description?: string | null
}

export interface SeoData {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | object | null
  faqJsonLd?: string | object | null
  articleJsonLd?: string | object | null
}

export interface HeaderLinkItem {
  text?: string | null
  title?: string | null
  url?: string | null
  slug?: string | null
  items?: HeaderLinkItem[] | MenuItem[] | any[]
  subLinks?: HeaderLinkItem[] | MenuItem[] | any[]
}

export interface HeaderButtons {
  b2BPortal?: HeaderLinkItem | null
  b2bPortal?: HeaderLinkItem | null
  afterSale?: HeaderLinkItem | null
  afterSales?: HeaderLinkItem | null
}

export interface HeaderActionItem {
  title?: string
  slug?: string
  url?: string | null
  items?: MenuItem[]
}

export interface LayoutResponse {
  languages?: (string | LanguageItem)[]
  menuItems?: MenuItem[]
  header?: HeaderButtons
  headerLinks?: HeaderLinkItem[]
  b2bPortal?: HeaderActionItem | boolean | string | null
  afterSale?: HeaderActionItem | MenuItem[] | boolean | null
  meta?: MetaData
  footer?: FooterData
  seo?: SeoData
}
