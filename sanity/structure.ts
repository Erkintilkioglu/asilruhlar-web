import { StructureBuilder } from "sanity/structure"

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("İçerik")
    .items([
      S.listItem()
        .title("🚀 Yayındakiler")
        .child(
          S.documentList()
            .title("Yayındakiler")
            .schemaType("post")
            .filter('_type == "post" && status == "published"')
        ),
      S.listItem()
        .title("📝 Taslaklar")
        .child(
          S.documentList()
            .title("Taslaklar")
            .schemaType("post")
            .filter('_type == "post" && status == "draft"')
        ),
      S.listItem()
        .title("📚 Tüm Yazılar")
        .child(S.documentTypeList("post").title("Tüm Yazılar")),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => item.getId() !== "post"),
    ])
