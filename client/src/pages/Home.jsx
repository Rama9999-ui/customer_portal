import { Box, Typography, Grid, Paper, Chip, Avatar, List, ListItem, ListItemAvatar, ListItemText, Button } from '@mui/material';
import { 
  Article, 
  Folder, 
  TrendingUp, 
  AccessTime, 
  Star,
  Add,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { theme } from '@theme/theme';
import { useSpaces } from '@contexts/SpaceContext';
import { usePages } from '@contexts/PageContext';
import { useDocuments } from '@contexts/DocumentContext';
import { StatCard } from '@components/Common';
import { format } from 'date-fns';

/**
 * Home Page - Dashboard Overview
 */

const Home = () => {
  const navigate = useNavigate();
  const { spaces } = useSpaces();
  const { getRecentPages, pages } = usePages();
  const { documents, getDocumentStats } = useDocuments();

  const recentPages = getRecentPages(5);
  const documentStats = getDocumentStats();

  const quickActions = [
    { label: 'Create Page', icon: <Article />, path: '/create/page', color: theme.colors.primary.main },
    { label: 'Create Space', icon: <Folder />, path: '/spaces/create', color: theme.colors.modules.spaces },
    { label: 'Upload Document', icon: <Add />, path: '/documents/upload', color: theme.colors.modules.documents },
  ];

  return (
    <Box>
      {/* Welcome Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight={700} color={theme.colors.text.primary} gutterBottom>
          Welcome to Customer Portal
        </Typography>
        <Typography variant="body1" color={theme.colors.text.secondary}>
          Your central knowledge base for documentation, runbooks, and KPI tracking
        </Typography>
      </Box>

      {/* Quick Actions */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {quickActions.map((action) => (
            <Button
              key={action.label}
              variant="outlined"
              startIcon={action.icon}
              onClick={() => navigate(action.path)}
              sx={{
                borderColor: action.color,
                color: action.color,
                '&:hover': {
                  backgroundColor: `${action.color}10`,
                  borderColor: action.color,
                },
              }}
            >
              {action.label}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Stats Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Spaces"
            value={spaces.length}
            icon={Folder}
            color={theme.colors.modules.spaces}
            onClick={() => navigate('/spaces')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Pages"
            value={pages.length}
            icon={Article}
            color={theme.colors.modules.pages}
            trend="up"
            trendValue="+5 this week"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Documents"
            value={documentStats.total}
            icon={TrendingUp}
            color={theme.colors.modules.documents}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Users"
            value="12"
            icon={Star}
            color={theme.colors.warning.main}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Recent Pages */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Recently Updated
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForward />}
                onClick={() => navigate('/recent')}
              >
                View All
              </Button>
            </Box>
            <List disablePadding>
              {recentPages.map((page) => (
                <ListItem
                  key={page.id}
                  button
                  onClick={() => navigate(`/pages/${page.id}`)}
                  sx={{
                    borderRadius: theme.borderRadius.md,
                    mb: 1,
                    '&:hover': {
                      backgroundColor: theme.colors.grey[50],
                    },
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ backgroundColor: theme.colors.primary.light }}>
                      <Article />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={page.title}
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                        <AccessTime sx={{ fontSize: 14, color: theme.colors.text.secondary }} />
                        <Typography variant="caption" color="text.secondary">
                          {format(new Date(page.updatedAt), 'MMM d, yyyy')}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">•</Typography>
                        <Typography variant="caption" color="text.secondary">
                          v{page.version}
                        </Typography>
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Spaces Overview */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Your Spaces
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForward />}
                onClick={() => navigate('/spaces')}
              >
                View All
              </Button>
            </Box>
            <Grid container spacing={2}>
              {spaces.slice(0, 4).map((space) => (
                <Grid item xs={6} key={space.id}>
                  <Paper
                    onClick={() => navigate(`/spaces/${space.id}`)}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      borderRadius: theme.borderRadius.md,
                      border: `1px solid ${theme.colors.grey[200]}`,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: space.color,
                        boxShadow: theme.shadows.md,
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: theme.borderRadius.sm,
                          backgroundColor: `${space.color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Folder sx={{ color: space.color, fontSize: 18 }} />
                      </Box>
                      <Chip
                        label={space.key}
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.65rem',
                          backgroundColor: `${space.color}15`,
                          color: space.color,
                        }}
                      />
                    </Box>
                    <Typography variant="body2" fontWeight={600} noWrap>
                      {space.name}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>

        {/* Document Summary */}
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight={600}>
                Document Library Summary
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForward />}
                onClick={() => navigate('/documents')}
              >
                View All
              </Button>
            </Box>
            <Grid container spacing={2}>
              {Object.entries(documentStats.byType).map(([type, count]) => (
                <Grid item xs={6} sm={4} md={2} key={type}>
                  <Paper
                    onClick={() => navigate(`/documents/${type}`)}
                    sx={{
                      p: 2,
                      textAlign: 'center',
                      cursor: 'pointer',
                      borderRadius: theme.borderRadius.md,
                      border: `1px solid ${theme.colors.grey[200]}`,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: theme.colors.primary.light,
                        boxShadow: theme.shadows.md,
                      },
                    }}
                  >
                    <Typography variant="h4" fontWeight={700} color={theme.colors.primary.main}>
                      {count}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                      {type}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
