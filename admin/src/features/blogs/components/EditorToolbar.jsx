import {
  Bold,
  Italic,
  Strikethrough,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  ImagePlus,
  Link2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export function EditorToolbar({
  editor,
  disabled,
  onSelectImage,
  onSelectLink,
}) {
  if (!editor) return null;

  const actions = [
    {
      icon: Bold,
      label: "Bold",
      active: editor.isActive("bold"),
      run: () => editor.chain().focus().toggleBold().run(),
    },
    {
      icon: Italic,
      label: "Italic",
      active: editor.isActive("italic"),
      run: () =>
        editor.chain().focus().toggleItalic().run(),
    },
    {
      icon: Strikethrough,
      label: "Strikethrough",
      active: editor.isActive("strike"),
      run: () =>
        editor.chain().focus().toggleStrike().run(),
    },
    {
      icon: Heading2,
      label: "Heading 2",
      active: editor.isActive("heading", { level: 2 }),
      run: () =>
        editor
          .chain()
          .focus()
          .toggleHeading({ level: 2 })
          .run(),
    },
    {
      icon: Heading3,
      label: "Heading 3",
      active: editor.isActive("heading", { level: 3 }),
      run: () =>
        editor
          .chain()
          .focus()
          .toggleHeading({ level: 3 })
          .run(),
    },
    {
      icon: List,
      label: "Bullet list",
      active: editor.isActive("bulletList"),
      run: () =>
        editor.chain().focus().toggleBulletList().run(),
    },
    {
      icon: ListOrdered,
      label: "Ordered list",
      active: editor.isActive("orderedList"),
      run: () =>
        editor.chain().focus().toggleOrderedList().run(),
    },
    {
      icon: Quote,
      label: "Blockquote",
      active: editor.isActive("blockquote"),
      run: () =>
        editor.chain().focus().toggleBlockquote().run(),
    },
    {
      icon: Link2,
      label: "Insert link",
      active: editor.isActive("link"),
      run: onSelectLink,
    },
    {
      icon: ImagePlus,
      label: "Insert image",
      run: onSelectImage,
    },
    {
      icon: Undo,
      label: "Undo",
      run: () => editor.chain().focus().undo().run(),
    },
    {
      icon: Redo,
      label: "Redo",
      run: () => editor.chain().focus().redo().run(),
    },
  ];

  return (
    <div className="flex flex-wrap gap-1 border-b bg-muted/40 p-2">
      {actions.map(({ icon: Icon, label, active, run }) => (
        <Button
          key={label}
          type="button"
          size="icon"
          variant={active ? "secondary" : "ghost"}
          title={label}
          aria-label={label}
          disabled={disabled}
          onClick={run}
        >
          <Icon className="size-4" />
        </Button>
      ))}
    </div>
  );
}
