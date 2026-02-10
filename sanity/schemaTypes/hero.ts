import { defineField, defineType } from 'sanity'

export const hero = defineType({
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site Başlığı',
      type: 'string',
      description: 'Ana sayfada görünecek başlık',
    }),
    defineField({
      name: 'description',
      title: 'Açıklama',
      type: 'text',
      description: 'Başlığın altında görünecek açıklama metni',
    }),
    defineField({
      name: 'image',
      title: 'Arkaplan Görseli',
      type: 'image',
      description: 'Hero bölümünün arka plan görseli',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'buttonText',
      title: 'Buton Yazısı',
      type: 'string',
      description: 'Buton üzerinde görünecek yazı (opsiyonel)',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})
