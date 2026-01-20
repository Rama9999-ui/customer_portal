import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  TextField,
  Breadcrumbs,
  Link,
  Chip,
  Autocomplete,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Save,
  Close,
  Publish,
} from '@mui/icons-material';
import { theme } from '@theme/theme';
import { useSpaces } from '@contexts/SpaceContext';
import { usePages } from '@contexts/PageContext';
import { RichTextEditor } from '@components/Editor';

/**
 * Page Edit/Create
 */

const PageEdit = () => {
  const { pageId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { spaces, getSpaceById } = useSpaces();
  const { getPageById, createPage, updatePage, getPagesBySpace } = usePages();

  const isNew = !pageId;
  const existingPage = pageId ? getPageById(pageId) : null;
  const initialSpaceId = searchParams.get('spaceId') || existingPage?.spaceId || '';

  const [title, setTitle] = useState(existingPage?.title || '');
  const [content, setContent] = useState(existingPage?.content || '');
  const [spaceId, setSpaceId] = useState(initialSpaceId);
  const [parentId, setParentId] = useState(existingPage?.parentId || '');
  const [labels, setLabels] = useState(existingPage?.labels || []);
  const [saving, setSaving] = useState(false);

  const space = getSpaceById(spaceId);
  const spacePages = spaceId ? getPagesBySpace(spaceId) : [];
  const availableParents = spacePages.filter(p => p.id !== pageId);

  const handleSave = async (publish = false) => {
    if (!title.trim() || !spaceId) return;

    setSaving(true);
    try {
      const pageData = {
        title,
        content,
        spaceId,
        parentId: parentId || null,
        labels,
      };

      if (isNew) {
        const newPage = await createPage(pageData);
        navigate(`/pages/${newPage.id}`);
      } else {
        await updatePage(pageId, pageData);
        navigate(`/pages/${pageId}`);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (existingPage) {
      navigate(`/pages/${pageId}`);
    } else if (spaceId) {
      navigate(`/spaces/${spaceId}`);
    } else {
      navigate('/');
    }
  };

  const suggestedLabels = [
    'documentation',
    'runbook',
    'guide',
    'security',
    'devops',
    'incident',
    'sla',
    'template',
    'how-to',
    'procedure',
  ];

  return (
    <Box>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link
          component="button"
          variant="body2"
          onClick={() => navigate('/')}
          sx={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          Home
        </Link>
        {space && (
          <Link
            component="button"
            variant="body2"
            onClick={() => navigate(`/spaces/${space.id}`)}
            sx={{ cursor: 'pointer', textDecoration: 'none' }}
          >
            {space.name}
          </Link>
        )}
        <Typography variant="body2" color="text.primary">
          {isNew ? 'Create Page' : 'Edit Page'}
        </Typography>
      </Breadcrumbs>

      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          {isNew ? 'Create New Page' : 'Edit Page'}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<Close />}
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={() => handleSave(false)}
            disabled={saving || !title.trim() || !spaceId}
          >
            {saving ? 'Saving...' : 'Save'}
          </Button>
        </Box>
      </Box>

      {/* Page Settings */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
        }}
      >
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <TextField
            label="Page Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            sx={{ flex: 2, minWidth: 300 }}
            placeholder="Enter page title..."
          />
          <FormControl sx={{ flex: 1, minWidth: 200 }} required>
            <InputLabel>Space</InputLabel>
            <Select
              value={spaceId}
              onChange={(e) => {
                setSpaceId(e.target.value);
                setParentId('');
              }}
              label="Space"
            >
              {spaces.map((s) => (
                <MenuItem key={s.id} value={s.id}>
                  {s.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ flex: 1, minWidth: 200 }}>
            <InputLabel>Parent Page</InputLabel>
            <Select
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              label="Parent Page"
              disabled={!spaceId}
            >
              <MenuItem value="">No parent (root page)</MenuItem>
              {availableParents.map((p) => (
                <MenuItem key={p.id} value={p.id}>
                  {p.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        <Box sx={{ mt: 2 }}>
          <Autocomplete
            multiple
            freeSolo
            options={suggestedLabels}
            value={labels}
            onChange={(e, newValue) => setLabels(newValue)}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  label={option}
                  size="small"
                  {...getTagProps({ index })}
                  key={option}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label="Labels"
                placeholder="Add labels..."
                helperText="Press Enter to add custom labels"
              />
            )}
          />
        </Box>
      </Paper>

      {/* Editor */}
      <Paper
        sx={{
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
          overflow: 'hidden',
        }}
      >
        <RichTextEditor
          content={content}
          onChange={setContent}
          placeholder="Start writing your page content..."
          minHeight={500}
        />
      </Paper>
    </Box>
  );
};

export default PageEdit;
