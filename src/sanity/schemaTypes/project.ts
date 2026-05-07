import { defineField, defineType } from 'sanity'

export const projectType = defineType({
  name:  'project',
  title: 'Project',
  type:  'document',
  fields: [
    defineField({
      name:       'title',
      title:      'Title',
      type:       'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name:  'slug',
      title: 'Slug',
      type:  'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name:    'category',
      title:   'Category',
      type:    'string',
      options: {
        list: [
          { title: 'Residential',  value: 'residential' },
          { title: 'Commercial',   value: 'commercial' },
          { title: 'Interior',     value: 'interior' },
          { title: 'Development',  value: 'development' },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'year',     title: 'Year',     type: 'number' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({
      name:       'coverImage',
      title:      'Cover Image',
      type:       'image',
      options:    { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name:  'gallery',
      title: 'Gallery',
      type:  'array',
      of: [{
        type: 'image',
        options: { hotspot: true },
        fields: [
          defineField({ name: 'alt',     title: 'Alt text', type: 'string' }),
          defineField({ name: 'caption', title: 'Caption',  type: 'string' }),
        ],
      }],
    }),
    defineField({ name: 'featured', title: 'Featured on homepage', type: 'boolean', initialValue: false }),
    defineField({ name: 'order',    title: 'Display order',        type: 'number', initialValue: 99 }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'coverImage' },
  },
  orderings: [
    { title: 'Order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
    { title: 'Year',  name: 'yearDesc', by: [{ field: 'year',  direction: 'desc' }] },
  ],
})
