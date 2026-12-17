import { useEffect, useState } from "react";

import { useEditor, EditorContent } from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { MediaPicker } from "@/shared/components/media/MediaPicker";
import { mediaApi } from "@/features/media/api/mediaApi";

import { ArticleLayout } from "./articleLayoutExtension";
import { LayoutPicker } from "./ArticleLayout";
import ArticleSectionDialog from "./ArticleSectionDialog";
import { EditorToolbar } from "./EditorToolbar";

const MediaImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),

      mediaId: {
        default: null,

        parseHTML: (element) =>
          element.getAttribute("data-media-id"),

        renderHTML: (attributes) =>
          attributes.mediaId
            ? { "data-media-id": attributes.mediaId }
            : {},
      },
    };
  },
});

export function BlogEditor({
  value = "",
  onChange,
  disabled = false,
}) {
  const [sectionLayout, setSectionLayout] = useState(null);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [2, 3, 4],
        },

        link: {
          openOnClick: false,
          protocols: ["https", "mailto", "tel"],
        },
      }),

      ArticleLayout,
      MediaImage.configure({
        inline: false,
        allowBase64: false,
      }),
    ],

    content: value,

    editable: !disabled,

    shouldRerenderOnTransaction: true,

    editorProps: {
      attributes: {
        class: "blog-editor min-h-[350px] p-5 outline-none",

        "aria-label": "Blog content editor",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  const insertImage = async (mediaOrId) => {
    if (!mediaOrId) return;

    const media =
      typeof mediaOrId === "string"
        ? await mediaApi.getById(mediaOrId)
        : mediaOrId;

    if (!media?._id || !media?.url) return;

    editor
      ?.chain()
      .focus()
      .insertContent({
        type: "image",
        attrs: {
          src: media.url,
          mediaId: media._id,
          alt: media.altText || media.title || "",
        },
      })
      .run();

    setMediaOpen(false);
  };

  const openLinkDialog = () => {
    setLink(editor?.getAttributes("link").href || "");
    setLinkError("");
    setLinkOpen(true);
  };

  const insertLink = () => {
    const href = link.trim();

    if (!href) {
      editor
        ?.chain()
        .focus()
        .extendMarkRange("link")
        .unsetLink()
        .run();

      setLinkOpen(false);
      return;
    }

    try {
      const url = new URL(href);

      if (
        !["https:", "mailto:", "tel:"].includes(
          url.protocol
        ) ||
        url.username ||
        url.password
      ) {
        throw new Error("Invalid URL");
      }

      editor
        ?.chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href })
        .run();

      setLinkOpen(false);
    } catch {
      setLinkError(
        "Enter a valid HTTPS, email or telephone link."
      );
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border">
      <EditorToolbar
        editor={editor}
        disabled={disabled}
        onSelectImage={() => setMediaOpen(true)}
        onSelectLink={openLinkDialog}
      />

      {editor && <LayoutPicker editor={editor} disabled={disabled} onAddSection={setSectionLayout} />}
      {editor && sectionLayout && <ArticleSectionDialog layout={sectionLayout} editor={editor} onClose={() => setSectionLayout(null)} />}
      <EditorContent editor={editor} />

      <MediaPicker
        open={mediaOpen}
        onOpenChange={setMediaOpen}
        initialFolder="blogs"
        onSelect={insertImage}
      />

      <Dialog open={linkOpen} onOpenChange={setLinkOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Insert Link</DialogTitle>

            <DialogDescription>
              Add a link to selected text.
            </DialogDescription>
          </DialogHeader>

          <Input
            value={link}
            onChange={(event) =>
              setLink(event.target.value)
            }
            placeholder="https://example.com"
            aria-label="Link URL"
          />

          {linkError && (
            <p
              role="alert"
              className="text-sm text-red-600"
            >
              {linkError}
            </p>
          )}

          <Button type="button" onClick={insertLink}>
            Apply Link
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
