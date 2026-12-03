import { defineField, defineType } from 'sanity'
import { inventions } from '../../src/data/inventions'

export const drawing = defineType({
  name: 'drawing',
  title: 'Patent drawing',
  type: 'document',

  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      options: {
        list: inventions
      },
      validation: (rule) => rule.required()
    }),

    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      validation: (rule) => rule.required()
    })
  ],

  preview: {
    select: {
      title: 'name',
      media: 'image'
    }
  }
})