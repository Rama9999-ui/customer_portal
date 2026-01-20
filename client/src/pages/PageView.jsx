import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Breadcrumbs,
  Link,
  Divider,
  Avatar,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Edit,
  MoreVert,
  Delete,
  History,
  Star,
  StarBorder,
  Share,
  Comment,
  AccessTime,
  Person,
} from '@mui/icons-material';
import { theme } from '@theme/theme';
import { useSpaces } from '@contexts/SpaceContext';
import { usePages } from '@contexts/PageContext';
import { format } from 'date-fns';

/**
 * Page View - Display page content
 */

const PageView = () => {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { getSpaceById } = useSpaces();
  const { getPageById, deletePage } = usePages();
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [commentDialogOpen, setCommentDialogOpen] = useState(false);
  const [newComment, setNewComment] = useState('');

  const page = getPageById(pageId);
  const space = page ? getSpaceById(page.spaceId) : null;

  if (!page) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          Page not found
        </Typography>
      </Box>
    );
  }

  const handleDelete = () => {
    deletePage(page.id);
    navigate(space ? `/spaces/${space.id}` : '/');
    setDeleteDialogOpen(false);
  };

  const handleAddComment = () => {
    // Add comment logic here
    setNewComment('');
    setCommentDialogOpen(false);
  };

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
          {page.title}
        </Typography>
      </Breadcrumbs>

      {/* Page Header */}
      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Typography variant="h4" fontWeight={700}>
                {page.title}
              </Typography>
              <IconButton onClick={() => setIsFavorite(!isFavorite)}>
                {isFavorite ? (
                  <Star sx={{ color: '#f59e0b' }} />
                ) : (
                  <StarBorder />
                )}
              </IconButton>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              {page.labels?.map((label) => (
                <Chip
                  key={label}
                  label={label}
                  size="small"
                  sx={{
                    backgroundColor: theme.colors.grey[100],
                  }}
                />
              ))}
            </Box>
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<Edit />}
              onClick={() => navigate(`/pages/${page.id}/edit`)}
            >
              Edit
            </Button>
            <IconButton onClick={(e) => setMenuAnchor(e.currentTarget)}>
              <MoreVert />
            </IconButton>
          </Box>
        </Box>

        {/* Meta Info */}
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem', backgroundColor: theme.colors.primary.main }}>
              {page.author?.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="body2" color="text.secondary">
              {page.author}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTime sx={{ fontSize: 16, color: theme.colors.text.secondary }} />
            <Typography variant="body2" color="text.secondary">
              Updated {format(new Date(page.updatedAt), 'MMM d, yyyy h:mm a')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <History sx={{ fontSize: 16, color: theme.colors.text.secondary }} />
            <Typography variant="body2" color="text.secondary">
              Version {page.version}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* Page Content */}
      <Paper
        sx={{
          p: 4,
          mb: 3,
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
          minHeight: 400,
        }}
      >
        <Box
          className="page-content"
          dangerouslySetInnerHTML={{ __html: page.content }}
          sx={{
            '& h1, & h2, & h3': {
              marginTop: 3,
              marginBottom: 1.5,
            },
            '& p': {
              marginBottom: 2,
              lineHeight: 1.7,
            },
            '& ul, & ol': {
              paddingLeft: 3,
              marginBottom: 2,
            },
            '& li': {
              marginBottom: 0.5,
            },
            '& blockquote': {
              borderLeft: `4px solid ${theme.colors.grey[300]}`,
              paddingLeft: 2,
              marginLeft: 0,
              color: theme.colors.text.secondary,
              fontStyle: 'italic',
            },
            '& code': {
              backgroundColor: theme.colors.grey[100],
              padding: '2px 6px',
              borderRadius: 4,
              fontFamily: theme.typography.fontFamily.monospace,
            },
            '& pre': {
              backgroundColor: theme.colors.grey[900],
              color: theme.colors.grey[100],
              padding: 2,
              borderRadius: theme.borderRadius.md,
              overflow: 'auto',
              '& code': {
                backgroundColor: 'transparent',
                padding: 0,
              },
            },
          }}
        />
      </Paper>

      {/* Comments Section */}
      <Paper
        sx={{
          p: 3,
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight={600}>
            Comments
          </Typography>
          <Button
            startIcon={<Comment />}
            onClick={() => setCommentDialogOpen(true)}
          >
            Add Comment
          </Button>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
          No comments yet. Be the first to comment!
        </Typography>
      </Paper>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
      >
        <MenuItem onClick={() => { navigate(`/pages/${page.id}/history`); setMenuAnchor(null); }}>
          <ListItemIcon><History fontSize="small" /></ListItemIcon>
          <ListItemText>View History</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => setMenuAnchor(null)}>
          <ListItemIcon><Share fontSize="small" /></ListItemIcon>
          <ListItemText>Share</ListItemText>
        </MenuItem>
        <Divider />
        <MenuItem 
          onClick={() => { setDeleteDialogOpen(true); setMenuAnchor(null); }}
          sx={{ color: theme.colors.error.main }}
        >
          <ListItemIcon><Delete fontSize="small" sx={{ color: theme.colors.error.main }} /></ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Page</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{page.title}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Comment Dialog */}
      <Dialog open={commentDialogOpen} onClose={() => setCommentDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Comment</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            multiline
            rows={4}
            fullWidth
            placeholder="Write your comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCommentDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleAddComment} variant="contained" disabled={!newComment.trim()}>
            Add Comment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PageView;
