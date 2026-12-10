import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.documentTypeListItem("entry").title("Entries"),
      S.divider(),
      S.listItem().title("About").id("about").child(S.document().schemaType("about").documentId("about")),
      S.listItem().title("Settings").id("settings").child(S.document().schemaType("settings").documentId("settings")),
    ]);
