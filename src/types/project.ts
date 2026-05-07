export interface GalleryImage {
  _key: string
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  caption?: string
}

export interface Project {
  _id: string
  _type: 'project'
  title: string
  slug: { current: string }
  category: 'residential' | 'commercial' | 'interior' | 'development'
  year: number
  location: string
  description: string
  coverImage: GalleryImage
  gallery: GalleryImage[]
  featured: boolean
  order: number
}

export interface ProjectCardData {
  _id: string
  title: string
  slug: { current: string }
  category: string
  year: number
  location: string
  coverImage: GalleryImage
}
