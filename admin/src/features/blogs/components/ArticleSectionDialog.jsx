import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MediaPicker } from "@/shared/components/media/MediaPicker";
import { mediaApi } from "@/features/media/api/mediaApi";

const textBlock = text => ({ type: "paragraph", content: [{ type: "text", text }] });

const layouts = {
  featureGrid: { name: "feature section", count: 4 },
  imageCards: { name: "image cards", count: 3 },
  timeline: { name: "timeline", count: 5 },
  text: { name: "text section", count: 0 },
};

export default function ArticleSectionDialog({ editor, layout, onClose }) {
  const [choosing, setChoosing] = useState(null);
  const [images, setImages] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(layouts[layout].count);

  async function chooseImage(value) {
    setChoosing(null);
    setError("");
    if (!value) return;
    setLoading(true);
    try {
      const media = typeof value === "string" ? await mediaApi.getById(value) : value;
      if (!media?.url || !media._id) throw new Error();
      setImages(previous => ({ ...previous, [choosing]: media }));
    } catch {
      setError("Could not load the selected image. Please choose again.");
    } finally {
      setLoading(false);
    }
  }

  function photoFields(index) {
    const image = images[index];
    return (
      <>
        <div className="flex flex-wrap items-center gap-3">
          {image && <img src={image.url} alt="" className="h-14 w-24 rounded object-cover" />}
          <Button type="button" disabled={loading} variant="outline" onClick={() => setChoosing(index)}>
            {image ? "Change photo" : "Choose photo"}
          </Button>
        </div>
        {image && <label className="block">Photo alt text (optional)
          <Input name={"alt" + index} defaultValue={image.altText || ""} key={image._id}
            placeholder={index === "cover" ? "Defaults to section heading" : "Defaults to card title"} />
        </label>}
      </>
    );
  }

  function insert(event) {
    event.preventDefault();
    event.stopPropagation();
    const data = new FormData(event.currentTarget);
    const read = key => data.get(key).trim();
    const indices = Array.from({ length: count }, (_, index) => index);
    const blank = Array.from(event.currentTarget.querySelectorAll("[required]"))
      .find(field => !field.value.trim());
    if (blank) {
      const item = blank.closest("fieldset")?.querySelector("legend")?.textContent;
      const label = blank.labels[0].textContent.trim().toLowerCase();
      setError(item ? `Enter the ${label} for ${item}.` : `Enter the ${label}.`);
      blank.focus();
      return;
    }
    if (layout === "featureGrid" && !images.cover) {
      setError("Choose a section photo.");
      return;
    }
    const missing = indices.find(index => !images[index]);
    if (layout === "imageCards" && missing !== undefined) {
      setError(`Choose a photo for Card ${missing + 1}.`);
      return;
    }

    const photo = index => ({
      type: "image",
      attrs: {
        mediaId: images[index]._id,
        src: images[index].url,
        alt: read("alt" + index) || read(index === "cover" ? "heading" : "title" + index),
      },
    });
    const blocks = [
      { ...textBlock(read("heading")), type: "heading", attrs: { level: 2 } },
      textBlock(read("intro")),
    ];
    if (layout === "featureGrid") blocks.push(photo("cover"));
    if (count) {
      blocks.push({
        type: layout === "timeline" ? "orderedList" : "bulletList",
        attrs: { layout },
        content: indices.map(index => {
          const content = [textBlock(read("title" + index)), textBlock(read("description" + index))];
          if (layout === "imageCards") content.push(photo(index));
          return { type: "listItem", content };
        }),
      });
    }
    const { $to } = editor.state.selection;
    const position = $to.depth ? $to.after(1) : $to.pos;
    const inserted = editor.chain().focus().insertContentAt(position, [...blocks, { type: "paragraph" }]).run();
    if (inserted) onClose();
    else setError("Could not insert the section. Try a blank line.");
  }

  return (
    <Dialog open onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add {layouts[layout].name}</DialogTitle>
          <DialogDescription>Insert after the current block. Edit the content directly in the article afterwards.</DialogDescription>
        </DialogHeader>
        <form noValidate onSubmit={insert} onChange={() => setError("")} className="space-y-4 text-sm">
          <label className="block">Section heading<Input required name="heading" /></label>
          <label className="block">{layout === "text" ? "Paragraph" : "Introduction"}
            <textarea required name="intro" rows={3} className="block w-full rounded-md border p-2" />
          </label>
          {layout === "featureGrid" && photoFields("cover")}
          {count > 0 && <>
            <div className="grid gap-3 sm:grid-cols-2">
              {Array.from({ length: count }, (_, index) => (
                <fieldset key={index} className="min-w-0 space-y-2 rounded-lg border p-3">
                  <legend>{layout === "timeline" ? "Step" : "Card"} {index + 1}</legend>
                  {layout === "imageCards" && photoFields(index)}
                  <label className="block">Title<Input required name={"title" + index} /></label>
                  <label className="block">Description<Input required name={"description" + index} /></label>
                </fieldset>
              ))}
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => setCount(count + 1)}>Add item</Button>
              <Button type="button" variant="outline" disabled={count === 1} onClick={() => setCount(count - 1)}>Remove last</Button>
            </div>
          </>}
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <Button type="submit" disabled={loading}>Insert section</Button>
        </form>
        <MediaPicker open={choosing !== null} onOpenChange={open => { if (!open) setChoosing(null); }} onSelect={chooseImage} />
      </DialogContent>
    </Dialog>
  );
}
