import { defineField, defineType } from "sanity"

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Ayarları",
  type: "document",
  __experimental_omnisearch_visibility: false,
  fields: [
    defineField({
      name: "title",
      title: "Site Başlığı",
      type: "string",
      description: "Site genelinde kullanılacak başlık (ör. navbar, footer)",
    }),
    defineField({
      name: "description",
      title: "Site Açıklaması",
      type: "text",
      description: "Meta açıklama ve genel tanıtım metni",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "Ana sayfa ve header’da kullanılacak logo",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "heroImage",
      title: "Hero Görseli (Ana Sayfa)",
      type: "image",
      description: "Ana sayfa hero bölümünde kullanılacak görsel (boş bırakılırsa Hero bölümündeki görsel kullanılır)",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "footerShortTitle",
      title: "Footer Kısa Başlık",
      type: "string",
      description: "Footer’da marka adı (ör. Asil Ruhlar)",
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Açıklama Metni",
      type: "text",
      description: "Footer’daki kısa tanıtım paragrafı",
    }),
    defineField({
      name: "twitter_url",
      title: "Twitter / X URL",
      type: "url",
      description: "Sosyal medya bağlantısı (opsiyonel)",
    }),
    defineField({
      name: "instagram_url",
      title: "Instagram URL",
      type: "url",
      description: "Sosyal medya bağlantısı (opsiyonel)",
    }),
  ],
  preview: {
    select: { title: "title", media: "logo" },
    prepare({ title, media }) {
      return {
        title: title || "Site Ayarları",
        media,
      }
    },
  },
})
