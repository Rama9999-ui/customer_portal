import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  List, 
  ListItem, 
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Breadcrumbs,
  Link,
  Collapse,
  TextField,
  InputAdornment,
} from '@mui/material';
import {
  Article,
  Add,
  MoreVert,
  Edit,
  Delete,
  ExpandMore,
  ChevronRight,
  Search,
  Folder,
  AccessTime,
} from '@mui/icons-material';
import { theme } from '@theme/theme';
import { useSpaces } from '@contexts/SpaceContext';
import { usePages } from '@contexts/PageContext';
import { format } from 'date-fns';

/**
 * Space View Page
 * Displays space content with page tree
 */

const PageTreeItem = ({ page, level = 0, childPages, navigate, onMenuOpen }) => {
  const [expanded, setExpanded] = useState(true);
  const children = childPages.filter(p => p.parentId === page.id);
  const hasChildren = children.length > 0;

  return (
    <>
      <ListItem
        disablePadding
        sx={{ display: 'block' }}
        secondaryAction={
          <IconButton size="small" onClick={(e) => onMenuOpen(e, page)}>
            <MoreVert fontSize="small" />
          </IconButton>
        }
      >
        <ListItemButton
          onClick={() => navigate(`/pages/${page.id}`)}
          sx={{
            pl: 2 + level * 3,
            borderRadius: theme.borderRadius.md,
            '&:hover': {
              backgroundColor: theme.colors.grey[50],
            },
          }}
        >
          {hasChildren && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded(!expanded);
              }}
              sx={{ mr: 1 }}
            >
              {expanded ? <ExpandMore fontSize="small" /> : <ChevronRight fontSize="small" />}
            </IconButton>
          )}
          {!hasChildren && <Box sx={{ width: 32 }} />}
          <ListItemIcon sx={{ minWidth: 36 }}>
            <Article sx={{ color: theme.colors.primary.light }} />
          </ListItemIcon>
          <ListItemText
            primary={page.title}
            secondary={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <AccessTime sx={{ fontSize: 12 }} />
                <Typography variant="caption">
                  {format(new Date(page.updatedAt), 'MMM d, yyyy')}
                </Typography>
              </Box>
            }
          />
          <Box sx={{ display: 'flex', gap: 0.5, mr: 4 }}>
            {page.labels?.slice(0, 2).map((label) => (
              <Chip
                key={label}
                label={label}
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  backgroundColor: theme.colors.grey[100],
                }}
              />
            ))}
          </Box>
        </ListItemButton>
      </ListItem>
      {hasChildren && (
        <Collapse in={expanded}>
          {children.map((child) => (
            <PageTreeItem
              key={child.id}
              page={child}
              level={level + 1}
              childPages={childPages}
              navigate={navigate}
              onMenuOpen={onMenuOpen}
            />
          ))}
        </Collapse>
      )}
    </>
  );
};

const SpaceView = () => {
  const { spaceId } = useParams();
  const navigate = useNavigate();
  const { getSpaceById } = useSpaces();
  const { getPagesBySpace, getRootPages, deletePage } = usePages();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedPage, setSelectedPage] = useState(null);

  const space = getSpaceById(spaceId);
  const allPages = getPagesBySpace(spaceId);
  const rootPages = getRootPages(spaceId);

  const filteredPages = searchQuery
    ? allPages.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : rootPages;

  const handleMenuOpen = (event, page) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setSelectedPage(page);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedPage(null);
  };

  const handleDeletePage = () => {
    if (selectedPage) {
      deletePage(selectedPage.id);
    }
    handleMenuClose();
  };

  if (!space) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          Space not found
        </Typography>
      </Box>
    );
  }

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
        <Link
          component="button"
          variant="body2"
          onClick={() => navigate('/spaces')}
          sx={{ cursor: 'pointer', textDecoration: 'none' }}
        >
          Spaces
        </Link>
        <Typography variant="body2" color="text.primary">
          {space.name}
        </Typography>
      </Breadcrumbs>

      {/* Space Header */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: theme.borderRadius.lg,
          borderLeft: `4px solid ${space.color}`,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: theme.borderRadius.lg,
                backgroundColor: `${space.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Folder sx={{ color: space.color, fontSize: 28 }} />
            </Box>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
                <Typography variant="h5" fontWeight={700}>
                  {space.name}
                </Typography>
                <Chip
                  label={space.key}
                  size="small"
                  sx={{
                    backgroundColor: `${space.color}15`,
                    color: space.color,
                    fontWeight: 600,
                  }}
                />
              </Box>
              <Typography variant="body2" color="text.secondary">
                {space.description}
              </Typography>
            </Box>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate(`/create/page?spaceId=${spaceId}`)}
            sx={{
              backgroundColor: space.color,
              '&:hover': {
                backgroundColor: space.color,
                filter: 'brightness(0.9)',
              },
            }}
          >
            Create Page
          </Button>
        </Box>
      </Paper>

      {/* Search and Filter */}
      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search pages in this space..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          size="small"
          sx={{ width: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Page Tree */}
      <Paper
        sx={{
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
        }}
      >
        <Box sx={{ p: 2, borderBottom: `1px solid ${theme.colors.grey[200]}` }}>
          <Typography variant="subtitle1" fontWeight={600}>
            Pages ({allPages.length})
          </Typography>
        </Box>
        {filteredPages.length === 0 ? (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {searchQuery ? 'No pages match your search' : 'No pages in this space yet'}
            </Typography>
            {!searchQuery && (
              <Button
                variant="outlined"
                startIcon={<Add />}
                onClick={() => navigate(`/create/page?spaceId=${spaceId}`)}
              >
                Create First Page
              </Button>
            )}
          </Box>
        ) : (
          <List disablePadding>
            {filteredPages.map((page) => (
              <PageTreeItem
                key={page.id}
                page={page}
                childPages={allPages}
                navigate={navigate}
                onMenuOpen={handleMenuOpen}
              />
            ))}
          </List>
        )}
      </Paper>

      {/* Page Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => { navigate(`/pages/${selectedPage?.id}/edit`); handleMenuClose(); }}>
          <ListItemIcon><Edit fontSize="small" /></ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeletePage} sx={{ color: theme.colors.error.main }}>
          <ListItemIcon><Delete fontSize="small" sx={{ color: theme.colors.error.main }} /></ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default SpaceView;
