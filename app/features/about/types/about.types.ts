export interface AboutHeroSection {
  title?: string
  subTitle?: string
  description?: string
  image?: string
  altImage?: string | null
}

export interface AboutIntroSection {
  title?: string
  highlighted_Title?: string
  description?: string
  image?: string
  altImage?: string | null
  video?: string | null
}

export interface AboutStatItem {
  Stat?: string
  value?: string
  title?: string
  label?: string
}

export interface OurVisionSection {
  mission_title?: string
  mission_description?: string
  vision_title?: string
  vision_description?: string
  main_icon?: string | null
  mission_icon?: string | null
  vision_icon?: string | null
  altImage?: string | null
  altVisionIcon?: string | null
  altMissionIcon?: string | null
}

export interface MissionItem {
  icon?: string | null
  altImage?: string | null
  title?: string
  description?: string | null
}

export interface OurValuesSection {
  title?: string
  body?: MissionItem[]
}

export interface BoardMemberItem {
  title?: string
  description?: string
  image?: string
  altImage?: string | null
  links?: any[]
}

export interface BoardMembersSection {
  title?: string
  subTitle?: string
  description?: string
  members?: BoardMemberItem[]
}

export interface PartnerItem {
  displayOrder?: number
  id?: number
  title?: string
  image?: string
  altImage?: string | null
  link?: string | null
}

export interface PartnersSection {
  title?: string
  subTitle?: string
  description?: string
  body?: PartnerItem[]
}

export interface AboutSeoData {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | null
  faqJsonLd?: string | null
  articleJsonLd?: string | null
}

export interface AboutPageResponse {
  hero?: AboutHeroSection
  about?: AboutIntroSection
  stats?: AboutStatItem[]
  our_vision?: OurVisionSection
  our_values?: OurValuesSection
  board_members?: BoardMembersSection
  partners?: PartnersSection
  seo?: AboutSeoData
}
