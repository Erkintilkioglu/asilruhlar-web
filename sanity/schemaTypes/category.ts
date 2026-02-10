import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Kategori',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Başlık',
      type: 'string',
      description: 'Kategorinin başlığı (Örn: Gündem)',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      description: 'URL\'de görünecek kısım (Örn: gundem)',
      options: {
        source: 'title',
      },
    }),
    defineField({
      name: 'description',
      title: 'Açıklama',
      type: 'text',
      description: 'Kategorinin kısa açıklaması (Örn: Güncel olayların analizi)',
    }),
    defineField({
      name: 'image',
      title: 'Kapak Görseli',
      type: 'image',
      description: 'Kategorinin kapak görseli',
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
