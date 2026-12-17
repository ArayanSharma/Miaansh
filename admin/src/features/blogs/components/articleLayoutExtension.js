import { Extension } from "@tiptap/react";

export const ArticleLayout = Extension.create({
  name: "articleLayout",
  addGlobalAttributes() {
    return [{
      types: ["bulletList", "orderedList"],
      attributes: {
        layout: {
          default: null,
          parseHTML: (element) => element.getAttribute("data-layout"),
          renderHTML: ({ layout }) => layout ? { "data-layout": layout } : {},
        },
      },
    }];
  },
});
