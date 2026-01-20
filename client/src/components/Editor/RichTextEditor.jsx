import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import Highlight from '@tiptap/extension-highlight';
import { Box, Paper, IconButton, Divider, Tooltip, ToggleButton, ToggleButtonGroup } from '@mui/material';
import {
  FormatBold,
  FormatItalic,
  FormatUnderlined,
  FormatListBulleted,
  FormatListNumbered,
  FormatQuote,
  Code,
  Link as LinkIcon,
  Image as ImageIcon,
  TableChart,
  CheckBox,
  Undo,
  Redo,
  FormatClear,
  Highlight as HighlightIcon,
} from '@mui/icons-material';
import { theme } from '@theme/theme';

/**
 * Rich Text Editor Component
 * TipTap-based WYSIWYG editor for page content
 */

const MenuBar = ({ editor }) => {
  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt('Enter image URL:');
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setLink = () => {
    const url = window.prompt('Enter URL:');
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const addTable = () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  };

  return (
    <Paper
      elevation={0}
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 0.5,
        p: 1,
        borderBottom: `1px solid ${theme.colors.grey[200]}`,
        backgroundColor: theme.colors.grey[50],
        borderRadius: `${theme.borderRadius.lg} ${theme.borderRadius.lg} 0 0`,
      }}
    >
      {/* History */}
      <Tooltip title="Undo">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
        >
          <Undo fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Redo">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
        >
          <Redo fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Headings */}
      <ToggleButtonGroup size="small" sx={{ '& .MuiToggleButton-root': { px: 1.5, py: 0.5, fontSize: '0.75rem' } }}>
        {[1, 2, 3].map((level) => (
          <ToggleButton
            key={level}
            value={level}
            selected={editor.isActive('heading', { level })}
            onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
          >
            H{level}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Text Formatting */}
      <Tooltip title="Bold">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleBold().run()}
          sx={{ backgroundColor: editor.isActive('bold') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatBold fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Italic">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          sx={{ backgroundColor: editor.isActive('italic') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatItalic fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Underline">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          sx={{ backgroundColor: editor.isActive('underline') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatUnderlined fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Highlight">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleHighlight().run()}
          sx={{ backgroundColor: editor.isActive('highlight') ? theme.colors.grey[200] : 'transparent' }}
        >
          <HighlightIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Code">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleCode().run()}
          sx={{ backgroundColor: editor.isActive('code') ? theme.colors.grey[200] : 'transparent' }}
        >
          <Code fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Lists */}
      <Tooltip title="Bullet List">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          sx={{ backgroundColor: editor.isActive('bulletList') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatListBulleted fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Numbered List">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          sx={{ backgroundColor: editor.isActive('orderedList') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatListNumbered fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Task List">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          sx={{ backgroundColor: editor.isActive('taskList') ? theme.colors.grey[200] : 'transparent' }}
        >
          <CheckBox fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Block Elements */}
      <Tooltip title="Quote">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          sx={{ backgroundColor: editor.isActive('blockquote') ? theme.colors.grey[200] : 'transparent' }}
        >
          <FormatQuote fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Code Block">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          sx={{ backgroundColor: editor.isActive('codeBlock') ? theme.colors.grey[200] : 'transparent' }}
        >
          <Code fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Insert Elements */}
      <Tooltip title="Insert Link">
        <IconButton
          size="small"
          onClick={setLink}
          sx={{ backgroundColor: editor.isActive('link') ? theme.colors.grey[200] : 'transparent' }}
        >
          <LinkIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Insert Image">
        <IconButton size="small" onClick={addImage}>
          <ImageIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Insert Table">
        <IconButton size="small" onClick={addTable}>
          <TableChart fontSize="small" />
        </IconButton>
      </Tooltip>

      <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />

      {/* Clear Formatting */}
      <Tooltip title="Clear Formatting">
        <IconButton
          size="small"
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
        >
          <FormatClear fontSize="small" />
        </IconButton>
      </Tooltip>
    </Paper>
  );
};

const RichTextEditor = ({ 
  content = '', 
  onChange, 
  placeholder = 'Start writing...',
  editable = true,
  minHeight = 300,
}) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
      }),
      Underline,
      Link.configure({
        openOnClick: false,
      }),
      Image,
      Placeholder.configure({
        placeholder,
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      Highlight.configure({
        multicolor: false,
      }),
    ],
    content,
    editable,
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML());
      }
    },
  });

  return (
    <Box
      sx={{
        border: `1px solid ${theme.colors.grey[200]}`,
        borderRadius: theme.borderRadius.lg,
        overflow: 'hidden',
        backgroundColor: theme.colors.background.paper,
      }}
    >
      {editable && <MenuBar editor={editor} />}
      <Box
        sx={{
          minHeight,
          '& .ProseMirror': {
            minHeight: minHeight - 60,
          },
        }}
      >
        <EditorContent editor={editor} />
      </Box>
    </Box>
  );
};

export default RichTextEditor;
