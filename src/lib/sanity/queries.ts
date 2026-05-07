import { groq } from 'next-sanity'

export const allProjectsQuery = groq`
  *[_type == "project"] | order(order asc) {
    _id,
    title,
    slug,
    category,
    year,
    location,
    coverImage,
    featured,
    order
  }
`

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(order asc)[0...6] {
    _id,
    title,
    slug,
    category,
    year,
    location,
    coverImage
  }
`

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    year,
    location,
    description,
    coverImage,
    gallery,
    featured
  }
`

export const allProjectSlugsQuery = groq`
  *[_type == "project"] { "slug": slug.current }
`
