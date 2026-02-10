import { defineField, defineType } from 'sanity'

export const post = defineType({
  name: 'post',
  title: 'Yazı',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
      description: 'Yazının başlığı',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL\'de görünecek kısım',
      options: {
        source: 'title',
      },
    }),
    defineField({
      name: 'mainImage',
      title: 'Kapak Resmi',
      type: 'image',
      description: 'Yazının kapak görseli',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'content',
      title: 'İçerik',
      type: 'array',
      description: 'Yazı içeriği',
      of: [
        {
          type: 'block',
        },
      ],
    }),
    defineField({
      name: 'category',
      title: 'Kategori',
      type: 'reference',
      description: 'Yazının kategorisi',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'status',
      title: 'Durum',
      type: 'string',
      description: 'Yazının yayın durumu',
      options: {
        list: [
          { title: 'Published', value: 'published' },
          { title: 'Draft', value: 'draft' },
        ],
      },
      initialValue: 'draft',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      categoryTitle: 'category.title',
    },
    prepare({ title, media, categoryTitle }) {
      return {
        title: title || 'Başlıksız',
        media,
        subtitle: categoryTitle ? `Kategori: ${categoryTitle}` : undefined,
      }
    },
  },
})
