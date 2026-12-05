export interface Project {
  slug: string
  title: string
  description: string
  longDescription?: string
  tags: string[]
  highlights?: string[]
  links: {
    github?: string
    live?: string
    demo?: string
  }
  /** Cover image; `dark` is swapped in when the site is in dark mode. */
  image?: ProjectImage
  /** The project's own app icon, shown beside its title. */
  logo?: string
  /** Project colour for its cover, hover border and labels (any CSS colour). */
  accent?: string
  /** Lucide icon shown on the fallback cover when there is no image. */
  icon?: ProjectIcon
  featured?: boolean
}

export interface ProjectImage {
  light: string
  dark?: string
  alt: string
  width: number
  height: number
}

export type ProjectIcon = 'globe' | 'calendar' | 'music' | 'code' | 'layout'

export interface Skill {
  name: string
  category: 'language' | 'framework' | 'tool' | 'platform' | 'cybersec'
  icon?: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}
