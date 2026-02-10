import { defineField, defineType } from 'sanity'

export const about = defineType({
  name: 'about',
  title: 'Hakkımızda',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
      description: 'Hakkımızda bölümünün ana başlığı',
    }),
    defineField({
      name: 'description',
      title: 'Açıklama Metni',
      type: 'text',
      description: 'Hakkımızda bölümünün açıklama metni',
    }),
    defineField({
      name: 'image',
      title: 'Görsel',
      type: 'image',
      description: 'Hakkımızda bölümü için görsel',
      options: {
        hotspot: true,
      },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
})
