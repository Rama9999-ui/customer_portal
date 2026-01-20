import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Paper, 
  Button, 
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Grid,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  Delete,
  MoreVert,
  Search,
  Description,
  PictureAsPdf,
  TableChart,
  InsertDriveFile,
  Visibility,
  FilterList,
} from '@mui/icons-material';
import { theme } from '@theme/theme';
import { useDocuments, DOCUMENT_TYPES } from '@contexts/DocumentContext';
import { StatCard } from '@components/Common';
import { format } from 'date-fns';

/**
 * Documents Library Page
 * Displays all documents: Audit, Backup, SLA, Compliance, Reports
 */

const getFileIcon = (mimeType) => {
  if (mimeType?.includes('pdf')) return <PictureAsPdf sx={{ color: '#dc2626' }} />;
  if (mimeType?.includes('spreadsheet') || mimeType?.includes('excel')) return <TableChart sx={{ color: '#059669' }} />;
  if (mimeType?.includes('word') || mimeType?.includes('document')) return <Description sx={{ color: '#0693e3' }} />;
  return <InsertDriveFile sx={{ color: theme.colors.text.secondary }} />;
};

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

const typeColors = {
  [DOCUMENT_TYPES.AUDIT]: '#7c3aed',
  [DOCUMENT_TYPES.BACKUP]: '#059669',
  [DOCUMENT_TYPES.SLA]: '#dc2626',
  [DOCUMENT_TYPES.COMPLIANCE]: '#d97706',
  [DOCUMENT_TYPES.REPORT]: '#0693e3',
  [DOCUMENT_TYPES.POLICY]: '#00287b',
  [DOCUMENT_TYPES.OTHER]: '#64748b',
};

const Documents = () => {
  const { type } = useParams();
  const navigate = useNavigate();
  const { documents, getDocumentsByType, deleteDocument, getDocumentStats, uploadDocument } = useDocuments();
  
  const [activeTab, setActiveTab] = useState(type || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadData, setUploadData] = useState({
    type: DOCUMENT_TYPES.OTHER,
    description: '',
    tags: '',
    spaceId: '',
  });

  const stats = getDocumentStats();

  const tabs = [
    { id: 'all', label: 'All Documents', count: documents.length },
    { id: DOCUMENT_TYPES.AUDIT, label: 'Audit', count: stats.byType[DOCUMENT_TYPES.AUDIT] || 0 },
    { id: DOCUMENT_TYPES.BACKUP, label: 'Backup', count: stats.byType[DOCUMENT_TYPES.BACKUP] || 0 },
    { id: DOCUMENT_TYPES.SLA, label: 'SLA', count: stats.byType[DOCUMENT_TYPES.SLA] || 0 },
    { id: DOCUMENT_TYPES.COMPLIANCE, label: 'Compliance', count: stats.byType[DOCUMENT_TYPES.COMPLIANCE] || 0 },
    { id: DOCUMENT_TYPES.REPORT, label: 'Reports', count: stats.byType[DOCUMENT_TYPES.REPORT] || 0 },
  ];

  const filteredDocuments = (() => {
    let docs = activeTab === 'all' ? documents : getDocumentsByType(activeTab);
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      docs = docs.filter(d => 
        d.name.toLowerCase().includes(query) ||
        d.description?.toLowerCase().includes(query) ||
        d.tags?.some(t => t.toLowerCase().includes(query))
      );
    }
    return docs;
  })();

  const handleMenuOpen = (event, doc) => {
    event.stopPropagation();
    setMenuAnchor(event.currentTarget);
    setSelectedDoc(doc);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedDoc(null);
  };

  const handleDelete = () => {
    if (selectedDoc) {
      deleteDocument(selectedDoc.id);
    }
    handleMenuClose();
  };

  const handleUpload = () => {
    // Mock file upload
    const mockFile = {
      name: `New Document ${Date.now()}.pdf`,
      size: 1234567,
      type: 'application/pdf',
    };
    uploadDocument(mockFile, {
      type: uploadData.type,
      description: uploadData.description,
      tags: uploadData.tags.split(',').map(t => t.trim()).filter(Boolean),
      spaceId: uploadData.spaceId,
    });
    setUploadDialogOpen(false);
    setUploadData({ type: DOCUMENT_TYPES.OTHER, description: '', tags: '', spaceId: '' });
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Document Library
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage audit reports, backup files, SLA documents, and more
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<CloudUpload />}
          onClick={() => setUploadDialogOpen(true)}
        >
          Upload Document
        </Button>
      </Box>

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="Total"
            value={stats.total}
            color={theme.colors.primary.main}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="Audit"
            value={stats.byType[DOCUMENT_TYPES.AUDIT] || 0}
            color={typeColors[DOCUMENT_TYPES.AUDIT]}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="Backup"
            value={stats.byType[DOCUMENT_TYPES.BACKUP] || 0}
            color={typeColors[DOCUMENT_TYPES.BACKUP]}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="SLA"
            value={stats.byType[DOCUMENT_TYPES.SLA] || 0}
            color={typeColors[DOCUMENT_TYPES.SLA]}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="Compliance"
            value={stats.byType[DOCUMENT_TYPES.COMPLIANCE] || 0}
            color={typeColors[DOCUMENT_TYPES.COMPLIANCE]}
          />
        </Grid>
        <Grid item xs={6} sm={4} md={2}>
          <StatCard
            title="Reports"
            value={stats.byType[DOCUMENT_TYPES.REPORT] || 0}
            color={typeColors[DOCUMENT_TYPES.REPORT]}
          />
        </Grid>
      </Grid>

      {/* Tabs and Search */}
      <Paper
        sx={{
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ borderBottom: `1px solid ${theme.colors.grey[200]}`, px: 2 }}>
          <Tabs
            value={activeTab}
            onChange={(e, val) => setActiveTab(val)}
            sx={{
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 500,
              },
            }}
          >
            {tabs.map((tab) => (
              <Tab
                key={tab.id}
                value={tab.id}
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {tab.label}
                    <Chip
                      label={tab.count}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: '0.7rem',
                        backgroundColor: activeTab === tab.id 
                          ? theme.colors.primary.main 
                          : theme.colors.grey[200],
                        color: activeTab === tab.id ? '#fff' : theme.colors.text.primary,
                      }}
                    />
                  </Box>
                }
              />
            ))}
          </Tabs>
        </Box>

        <Box sx={{ p: 2, borderBottom: `1px solid ${theme.colors.grey[200]}` }}>
          <TextField
            placeholder="Search documents..."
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

        {/* Table */}
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Size</TableCell>
                <TableCell>Uploaded By</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Tags</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredDocuments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}>
                    <Typography color="text.secondary">
                      {searchQuery ? 'No documents match your search' : 'No documents found'}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                filteredDocuments.map((doc) => (
                  <TableRow
                    key={doc.id}
                    hover
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        {getFileIcon(doc.mimeType)}
                        <Box>
                          <Typography variant="body2" fontWeight={500}>
                            {doc.name}
                          </Typography>
                          {doc.description && (
                            <Typography variant="caption" color="text.secondary">
                              {doc.description}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={doc.type}
                        size="small"
                        sx={{
                          backgroundColor: `${typeColors[doc.type]}15`,
                          color: typeColors[doc.type],
                          textTransform: 'capitalize',
                          fontWeight: 500,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {formatFileSize(doc.size)}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {doc.uploadedBy}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {format(new Date(doc.uploadedAt), 'MMM d, yyyy')}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {doc.tags?.slice(0, 2).map((tag) => (
                          <Chip
                            key={tag}
                            label={tag}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.65rem',
                              backgroundColor: theme.colors.grey[100],
                            }}
                          />
                        ))}
                        {doc.tags?.length > 2 && (
                          <Chip
                            label={`+${doc.tags.length - 2}`}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.65rem',
                              backgroundColor: theme.colors.grey[100],
                            }}
                          />
                        )}
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" sx={{ mr: 0.5 }}>
                        <Download fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={(e) => handleMenuOpen(e, doc)}>
                        <MoreVert fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Context Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon><Visibility fontSize="small" /></ListItemIcon>
          <ListItemText>View Details</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ListItemIcon><Download fontSize="small" /></ListItemIcon>
          <ListItemText>Download</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDelete} sx={{ color: theme.colors.error.main }}>
          <ListItemIcon><Delete fontSize="small" sx={{ color: theme.colors.error.main }} /></ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onClose={() => setUploadDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Upload Document</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box
              sx={{
                border: `2px dashed ${theme.colors.grey[300]}`,
                borderRadius: theme.borderRadius.lg,
                p: 4,
                textAlign: 'center',
                cursor: 'pointer',
                '&:hover': {
                  borderColor: theme.colors.primary.main,
                  backgroundColor: theme.colors.grey[50],
                },
              }}
            >
              <CloudUpload sx={{ fontSize: 48, color: theme.colors.grey[400], mb: 1 }} />
              <Typography variant="body1" fontWeight={500}>
                Click to upload or drag and drop
              </Typography>
              <Typography variant="body2" color="text.secondary">
                PDF, DOCX, XLSX up to 50MB
              </Typography>
            </Box>
            <FormControl fullWidth>
              <InputLabel>Document Type</InputLabel>
              <Select
                value={uploadData.type}
                onChange={(e) => setUploadData({ ...uploadData, type: e.target.value })}
                label="Document Type"
              >
                {Object.values(DOCUMENT_TYPES).map((t) => (
                  <MenuItem key={t} value={t} sx={{ textTransform: 'capitalize' }}>
                    {t}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Description"
              value={uploadData.description}
              onChange={(e) => setUploadData({ ...uploadData, description: e.target.value })}
              multiline
              rows={2}
            />
            <TextField
              label="Tags"
              value={uploadData.tags}
              onChange={(e) => setUploadData({ ...uploadData, tags: e.target.value })}
              placeholder="Comma-separated tags"
              helperText="e.g., audit, q4, 2024"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUploadDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleUpload} variant="contained">
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Documents;
