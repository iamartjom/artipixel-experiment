import type {StructureResolver} from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Hero Section')
        .id('heroSection')
        .child(
          S.document()
            .schemaType('heroSection')
            .documentId('ed654e51-ba61-4bb1-8577-a8449ae61d1c')
            .title('Hero Section Highlights')
        ),
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('dc11ee20-e1f2-4344-aed9-e40590eaf633')
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => !['siteSettings', 'heroSection'].includes(listItem.getId() || '')
      ),
    ])
