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

export function LayoutPicker({ editor, disabled, onAddSection }) {
  const list = editor.isActive("orderedList") ? "orderedList" : editor.isActive("bulletList") ? "bulletList" : null;

  function apply(layout) {
    const type = layout === "timeline" ? "orderedList" : "bulletList";
    const chain = editor.chain().focus();
    if (!layout && list) return chain.updateAttributes(list, { layout: null }).run();
    if (!list) {
      return chain.insertContent([
        { type, attrs: { layout }, content: [
          { type: "listItem", content: [{ type: "paragraph" }] },
        ] },
        { type: "paragraph" },
      ]).run();
    }
    if (type !== list) chain.toggleList(type, "listItem");
    chain.updateAttributes(type, { layout }).run();
  }

  return (
    <div className="space-y-2 border-b bg-slate-50 p-3 text-sm text-slate-800">
      <label>Article layout
        <select className="ml-2 rounded border bg-white p-2" disabled={disabled}
          value={list ? editor.getAttributes(list).layout || "" : ""}
          onChange={(event) => apply(event.target.value)}>
          <option value="">Standard</option>
          <option value="featureGrid">Feature grid</option>
          <option value="imageCards">Image cards</option>
          <option value="timeline">Numbered timeline</option>
        </select>
      </label>
      <div className="flex flex-wrap gap-2">
        {Object.entries({
          featureGrid: "Add feature section",
          imageCards: "Add image cards",
          text: "Add text section",
          timeline: "Add timeline",
        }).map(([layout, label]) => (
          <button key={layout} type="button" disabled={disabled} onClick={() => onAddSection(layout)}
            className="rounded-md border border-teal-700 px-3 py-2 font-medium text-teal-800 hover:bg-teal-50">
            {label}
          </button>
        ))}
      </div>
      <p>Choose a layout inside a list or insert one on a blank line. The first paragraph is the title. Use Shift+Enter for a description, Enter for another item and the image tool for a photo.</p>
    </div>
  );
}
