import { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import ImageExtension from '@tiptap/extension-image';
import LinkExtension from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Underline from '@tiptap/extension-underline';
import Youtube from '@tiptap/extension-youtube';
import { Button } from '@/components/ui/button';
import { api, safeUrl } from '@/lib/wordpress/client';
import { GoogleIcon } from './GoogleIcons';

export type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  minHeight?: number;
};

export default function RichTextEditor({
  value,
  onChange,
  label,
  placeholder,
  minHeight = 180,
}: RichTextEditorProps) {
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [mediaBusy, setMediaBusy] = useState(false);
  const [mediaError, setMediaError] = useState('');
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      LinkExtension.configure({
        openOnClick: false,
        HTMLAttributes: { target: '_blank', rel: 'noopener noreferrer' },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ImageExtension.configure({ allowBase64: false }),
      Youtube.configure({
        width: 640,
        height: 360,
        nocookie: true,
        HTMLAttributes: { class: 'academy-rich-video' },
      }),
      Placeholder.configure({ placeholder: placeholder || 'Rédigez votre contenu…' }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'academy-rich-editor',
        role: 'textbox',
        'aria-label': label,
        'aria-multiline': 'true',
        style: `min-height: ${minHeight}px`,
      },
    },
    onUpdate: ({ editor: currentEditor }) => onChange(currentEditor.getHTML()),
  }, [placeholder, minHeight, label]);

  useEffect(() => {
    if (editor && editor.getHTML() !== value) editor.commands.setContent(value, false);
  }, [editor, value]);

  async function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    setMediaError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setMediaError('Choisissez une image JPG, PNG ou WEBP.');
      input.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMediaError('L’image ne peut pas dépasser 5 Mo.');
      input.value = '';
      return;
    }
    setMediaBusy(true);
    try {
      const media = await api.uploadMedia(file);
      editor?.chain().focus().setImage({ src: media.source_url, alt: file.name }).run();
    } catch (uploadError) {
      setMediaError(uploadError instanceof Error ? uploadError.message : 'L’image n’a pas pu être ajoutée au contenu.');
    } finally {
      setMediaBusy(false);
      input.value = '';
    }
  }

  function addLink() {
    if (!editor) return;
    const currentUrl = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Adresse du lien (HTTP ou HTTPS)', currentUrl || 'https://');
    if (url === null) return;
    if (!url.trim()) {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    if (!safeUrl(url.trim())) {
      setMediaError('Saisissez une adresse HTTP ou HTTPS valide.');
      return;
    }
    setMediaError('');
    editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run();
  }

  function addVideo() {
    if (!editor) return;
    const url = window.prompt('Lien YouTube ou Vimeo à intégrer');
    if (!url) return;
    if (!safeUrl(url.trim())) {
      setMediaError('Saisissez une adresse HTTP ou HTTPS valide.');
      return;
    }
    setMediaError('');
    try {
      editor.chain().focus().setYoutubeVideo({ src: url.trim(), width: 640, height: 360 }).run();
    } catch {
      setMediaError('Cette adresse vidéo n’est pas prise en charge.');
    }
  }

  return <div className="academy-field sm:col-span-2">
    <span>{label}</span>
    <div className="overflow-hidden rounded-md border border-input bg-background">
      <div className="flex flex-wrap gap-1 border-b border-input bg-muted/40 p-2" aria-label={`Mise en forme pour ${label}`}>
        <Button type="button" variant="ghost" size="sm" disabled={!editor || !editor.can().undo()} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().undo().run()} aria-label="Annuler" title="Annuler"><GoogleIcon name="undo" size={20} /></Button>
        <Button type="button" variant="ghost" size="sm" disabled={!editor || !editor.can().redo()} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().redo().run()} aria-label="Rétablir" title="Rétablir"><GoogleIcon name="redo" size={20} /></Button>
        <select className="h-9 rounded-md border border-input bg-background px-2 text-sm" aria-label="Style du paragraphe" defaultValue="paragraph" onChange={event => {
          if (event.target.value === 'paragraph') editor?.chain().focus().setParagraph().run();
          else editor?.chain().focus().toggleHeading({ level: Number(event.target.value) as 1 | 2 | 3 }).run();
        }}>
          <option value="paragraph">Paragraphe</option><option value="1">Titre 1</option><option value="2">Titre 2</option><option value="3">Titre 3</option>
        </select>
        <Button type="button" variant={editor?.isActive('bold') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleBold().run()} aria-label="Gras" aria-pressed={editor?.isActive('bold')}><GoogleIcon name="format_bold" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('italic') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleItalic().run()} aria-label="Italique" aria-pressed={editor?.isActive('italic')}><GoogleIcon name="format_italic" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('underline') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleUnderline().run()} aria-label="Souligné" aria-pressed={editor?.isActive('underline')}><GoogleIcon name="format_underlined" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('strike') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleStrike().run()} aria-label="Barré" aria-pressed={editor?.isActive('strike')}><GoogleIcon name="strikethrough_s" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('bulletList') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleBulletList().run()} aria-label="Liste à puces" aria-pressed={editor?.isActive('bulletList')}><GoogleIcon name="format_list_bulleted" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('orderedList') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleOrderedList().run()} aria-label="Liste numérotée" aria-pressed={editor?.isActive('orderedList')}><GoogleIcon name="format_list_numbered" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('blockquote') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().toggleBlockquote().run()} aria-label="Citation" aria-pressed={editor?.isActive('blockquote')}><GoogleIcon name="format_quote" size={20} /></Button>
        <Button type="button" variant={editor?.isActive('link') ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={addLink} aria-label="Ajouter un lien" aria-pressed={editor?.isActive('link')}><GoogleIcon name="link" size={20} /></Button>
        <Button type="button" variant="ghost" size="sm" disabled={!editor || mediaBusy} onMouseDown={event => event.preventDefault()} onClick={() => imageInputRef.current?.click()} aria-label="Ajouter une image" title={mediaBusy ? 'Envoi en cours…' : 'Ajouter une image'}><GoogleIcon name="image" size={20} /></Button>
        <input ref={imageInputRef} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp" aria-label="Choisir une image à insérer" onChange={event => void uploadImage(event)} />
        <Button type="button" variant={editor?.isActive({ textAlign: 'left' }) ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().setTextAlign('left').run()} aria-label="Aligner à gauche" aria-pressed={editor?.isActive({ textAlign: 'left' })} title="Aligner à gauche"><GoogleIcon name="format_align_left" size={20} /></Button>
        <Button type="button" variant={editor?.isActive({ textAlign: 'center' }) ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().setTextAlign('center').run()} aria-label="Centrer" aria-pressed={editor?.isActive({ textAlign: 'center' })} title="Centrer"><GoogleIcon name="format_align_center" size={20} /></Button>
        <Button type="button" variant={editor?.isActive({ textAlign: 'right' }) ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().setTextAlign('right').run()} aria-label="Aligner à droite" aria-pressed={editor?.isActive({ textAlign: 'right' })} title="Aligner à droite"><GoogleIcon name="format_align_right" size={20} /></Button>
        <Button type="button" variant={editor?.isActive({ textAlign: 'justify' }) ? 'secondary' : 'ghost'} size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().setTextAlign('justify').run()} aria-label="Justifier" aria-pressed={editor?.isActive({ textAlign: 'justify' })} title="Justifier"><GoogleIcon name="format_align_justify" size={20} /></Button>
        <Button type="button" variant="ghost" size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={addVideo} aria-label="Ajouter une vidéo" title="Ajouter une vidéo YouTube ou Vimeo"><GoogleIcon name="smart_display" size={20} /></Button>
        <Button type="button" variant="ghost" size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().setHorizontalRule().run()} aria-label="Insérer une ligne horizontale" title="Insérer une ligne horizontale"><GoogleIcon name="horizontal_rule" size={20} /></Button>
        <Button type="button" variant="ghost" size="sm" disabled={!editor} onMouseDown={event => event.preventDefault()} onClick={() => editor?.chain().focus().unsetAllMarks().clearNodes().run()} aria-label="Effacer la mise en forme" title="Effacer la mise en forme"><GoogleIcon name="format_clear" size={20} /></Button>
      </div>
      <EditorContent editor={editor} />
    </div>
    {mediaError && <p role="alert" className="text-sm text-destructive">{mediaError}</p>}
  </div>;
}
