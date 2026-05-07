export type { Project, ProjectCardData, GalleryImage } from './project'

export interface NavLink {
  label: string
  href: string
}

export interface Service {
  number: string
  title: string
  description: string
}

export interface Stat {
  value: string
  label: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
}
