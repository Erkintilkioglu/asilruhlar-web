import { defineField, defineType } from 'sanity'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    // Giriş Bölümü
    defineField({
      name: 'mainTitle',
      title: 'Ana Başlık',
      type: 'string',
      description: 'Hakkımızda sayfasının ana başlığı',
    }),
    defineField({
      name: 'mainDescription',
      title: 'Ana Açıklama',
      type: 'text',
      description: 'Hakkımızda sayfasının ana açıklama metni',
    }),
    defineField({
      name: 'image',
      title: 'Görsel',
      type: 'image',
      description: 'Hakkımızda sayfası için görsel',
      options: {
        hotspot: true,
      },
    }),
    // Neden Bölümü
    defineField({
      name: 'whyTitle',
      title: 'Neden Başlığı',
      type: 'string',
      description: '"Neden Asil Ruhlar?" bölümünün başlığı',
    }),
    defineField({
      name: 'whyDescription',
      title: 'Neden Açıklama',
      type: 'text',
      description: '"Neden Asil Ruhlar?" bölümünün açıklama metni',
    }),
    // Manifesto Bölümü
    defineField({
      name: 'manifestoTitle',
      title: 'Manifesto Başlığı',
      type: 'string',
      description: 'Manifesto bölümünün başlığı',
    }),
    defineField({
      name: 'manifestoDescription',
      title: 'Manifesto Metni',
      type: 'text',
      description: 'Manifesto bölümünün uzun açıklama metni',
    }),
    // Semboller (Array)
    defineField({
      name: 'symbols',
      title: 'Semboller',
      type: 'array',
      description: 'Kanatlı Meşale sembolünün açıklamaları (Kanatlar, Meşale vb.)',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Başlık',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Açıklama',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        },
      ],
    }),
    // İlkeler (Array)
    defineField({
      name: 'principles',
      title: 'İlkeler',
      type: 'array',
      description: 'Topluluğun temel ilkeleri listesi',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Başlık',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Açıklama',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'mainTitle',
    },
  },
})
