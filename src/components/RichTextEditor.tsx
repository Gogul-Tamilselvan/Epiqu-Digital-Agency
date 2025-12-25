import { useState, useRef } from "react";
import { useState, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Link,
  Quote,
  Minus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  required?: boolean;
  id?: string;
}

const RichTextEditor = ({
  value,
  onChange,
  placeholder,
  rows = 10,
  required,
  id,
}: RichTextEditorProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showPreview, setShowPreview] = useState(false);

  const insertTag = (startTag: string, endTag: string = "") => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);
    
    const newText = 
      value.substring(0, start) + 
      startTag + 
      selectedText + 
      endTag + 
      value.substring(end);
    
    onChange(newText);
    
    // Restore focus and cursor position
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + startTag.length + selectedText.length + endTag.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const wrapSelection = (tag: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end) || "text";
    
    const newText = 
      value.substring(0, start) + 
      `<${tag}>${selectedText}</${tag}>` + 
      value.substring(end);
    
    onChange(newText);
    
    setTimeout(() => {
      textarea.focus();
    }, 0);
  };

  const insertBlock = (block: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const newText = 
      value.substring(0, start) + 
      block + 
      value.substring(start);
    
    onChange(newText);
    
    setTimeout(() => {
      textarea.focus();
    }, 0);
  };

  const formatButtons = [
    { 
      icon: Bold, 
      label: "Bold", 
      action: () => wrapSelection("strong"),
      shortcut: "Ctrl+B"
    },
    { 
      icon: Italic, 
      label: "Italic", 
      action: () => wrapSelection("em"),
      shortcut: "Ctrl+I"
    },
    { 
      icon: Heading1, 
      label: "Heading 1", 
      action: () => wrapSelection("h2"),
    },
    { 
      icon: Heading2, 
      label: "Heading 2", 
      action: () => wrapSelection("h3"),
    },
    { 
      icon: Quote, 
      label: "Quote", 
      action: () => wrapSelection("blockquote"),
    },
    { 
      icon: List, 
      label: "Bullet List", 
      action: () => insertBlock("\n<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</ul>\n"),
    },
    { 
      icon: ListOrdered, 
      label: "Numbered List", 
      action: () => insertBlock("\n<ol>\n  <li>Step 1</li>\n  <li>Step 2</li>\n</ol>\n"),
    },
    { 
      icon: Link, 
      label: "Link", 
      action: () => insertTag('<a href="URL" class="text-primary hover:underline">', '</a>'),
    },
    { 
      icon: Minus, 
      label: "Divider", 
      action: () => insertBlock("\n<hr class=\"my-6 border-border\" />\n"),
    },
  ];

  return (
    <div className="space-y-2">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 p-2 bg-muted/50 rounded-lg border border-border">
        {formatButtons.map((btn) => (
          <Button
            key={btn.label}
            type="button"
            variant="ghost"
            size="sm"
            onClick={btn.action}
            title={btn.label}
            className="h-8 w-8 p-0"
          >
            <btn.icon className="w-4 h-4" />
          </Button>
        ))}
        
        <div className="h-6 w-px bg-border mx-1" />
        
        <Button
          type="button"
          variant={showPreview ? "secondary" : "ghost"}
          size="sm"
          onClick={() => setShowPreview(!showPreview)}
          className="h-8 px-3 text-xs"
        >
          {showPreview ? "Edit" : "Preview"}
        </Button>
      </div>

      {/* Quick Help */}
      <div className="text-xs text-muted-foreground px-1">
        Tip: Select text then click a button to wrap it, or click to insert at cursor
      </div>

      {/* Editor / Preview */}
      {showPreview ? (
        <div 
          className={cn(
            "min-h-[200px] p-4 bg-background rounded-lg border border-border",
            "prose prose-sm dark:prose-invert max-w-none",
            "[&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-6 [&_h2]:mb-3",
            "[&_h3]:text-lg [&_h3]:font-medium [&_h3]:mt-4 [&_h3]:mb-2",
            "[&_p]:mb-4 [&_p]:leading-relaxed",
            "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4",
            "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4",
            "[&_li]:mb-1",
            "[&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:my-4",
            "[&_a]:text-primary [&_a]:hover:underline",
            "[&_strong]:font-semibold",
            "[&_em]:italic"
          )}
          dangerouslySetInnerHTML={{ __html: value || "<p class='text-muted-foreground'>Preview will appear here...</p>" }}
        />
      ) : (
        <Textarea
          ref={textareaRef}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          required={required}
          className="font-mono text-sm"
        />
      )}

      {/* Common Tags Reference */}
      <details className="text-xs">
        <summary className="text-muted-foreground cursor-pointer hover:text-foreground">
          HTML Tags Reference
        </summary>
        <div className="mt-2 p-3 bg-muted/50 rounded-lg space-y-1 text-muted-foreground">
          <p><code className="bg-muted px-1 rounded">&lt;p&gt;...&lt;/p&gt;</code> - Paragraph</p>
          <p><code className="bg-muted px-1 rounded">&lt;strong&gt;...&lt;/strong&gt;</code> - Bold text</p>
          <p><code className="bg-muted px-1 rounded">&lt;em&gt;...&lt;/em&gt;</code> - Italic text</p>
          <p><code className="bg-muted px-1 rounded">&lt;h2&gt;...&lt;/h2&gt;</code> - Section heading</p>
          <p><code className="bg-muted px-1 rounded">&lt;h3&gt;...&lt;/h3&gt;</code> - Sub-heading</p>
          <p><code className="bg-muted px-1 rounded">&lt;ul&gt;&lt;li&gt;...&lt;/li&gt;&lt;/ul&gt;</code> - Bullet list</p>
          <p><code className="bg-muted px-1 rounded">&lt;ol&gt;&lt;li&gt;...&lt;/li&gt;&lt;/ol&gt;</code> - Numbered list</p>
          <p><code className="bg-muted px-1 rounded">&lt;blockquote&gt;...&lt;/blockquote&gt;</code> - Quote block</p>
          <p><code className="bg-muted px-1 rounded">&lt;a href="URL"&gt;...&lt;/a&gt;</code> - Link</p>
        </div>
      </details>
    </div>
  );
};

export default RichTextEditor;
