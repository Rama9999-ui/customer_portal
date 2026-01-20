import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Box, 
  Typography, 
  Collapse,
  IconButton,
  Tooltip,
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import {
  Dashboard,
  Article,
  Folder,
  Description,
  BarChart,
  ExpandLess,
  ExpandMore,
  Security,
  Engineering,
  People,
  VerifiedUser,
  Add,
  Star,
  History,
  Settings,
} from '@mui/icons-material';
import { theme } from '@theme/theme';
import { useSpaces } from '@contexts/SpaceContext';

/**
 * Sidebar Navigation - Confluence-style
 */

const iconMap = {
  Security: Security,
  Engineering: Engineering,
  People: People,
  VerifiedUser: VerifiedUser,
  BarChart: BarChart,
};

const Sidebar = ({ open }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { spaces } = useSpaces();
  const [expandedSpaces, setExpandedSpaces] = useState({});
  const [openSections, setOpenSections] = useState({
    spaces: true,
    documents: false,
    recent: false,
  });

  const mainMenuItems = [
    { 
      id: 'home', 
      label: 'Home', 
      icon: <Dashboard />, 
      path: '/', 
      color: theme.colors.primary.light,
    },
    { 
      id: 'recent', 
      label: 'Recent', 
      icon: <History />, 
      path: '/recent', 
      color: theme.colors.secondary.main,
    },
    { 
      id: 'favorites', 
      label: 'Favorites', 
      icon: <Star />, 
      path: '/favorites', 
      color: '#f59e0b',
    },
  ];

  const documentTypes = [
    { id: 'audit', label: 'Audit Reports', icon: <VerifiedUser />, path: '/documents/audit', color: '#7c3aed' },
    { id: 'backup', label: 'Backup Files', icon: <Folder />, path: '/documents/backup', color: '#059669' },
    { id: 'sla', label: 'SLA Documents', icon: <Description />, path: '/documents/sla', color: '#dc2626' },
    { id: 'compliance', label: 'Compliance', icon: <Security />, path: '/documents/compliance', color: '#d97706' },
    { id: 'reports', label: 'Reports', icon: <BarChart />, path: '/documents/reports', color: '#0693e3' },
  ];

  const toggleSection = (section) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleSpace = (spaceId) => {
    setExpandedSpaces(prev => ({ ...prev, [spaceId]: !prev[spaceId] }));
  };

  const getSpaceIcon = (iconName) => {
    const IconComponent = iconMap[iconName];
    return IconComponent ? <IconComponent /> : <Folder />;
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? theme.layout.sidebarWidth : theme.layout.sidebarCollapsedWidth,
        flexShrink: 0,
        zIndex: 1400,
        '& .MuiDrawer-paper': {
          width: open ? theme.layout.sidebarWidth : theme.layout.sidebarCollapsedWidth,
          boxSizing: 'border-box',
          backgroundColor: theme.colors.background.sidebar,
          color: theme.colors.text.white,
          transition: `width ${theme.transitions.duration.standard} ${theme.transitions.easing.easeInOut}`,
          overflowX: 'hidden',
          borderRight: 'none',
          boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
          position: 'fixed !important',
          height: `calc(100vh - ${theme.layout.headerHeight}) !important`,
          top: `${theme.layout.headerHeight} !important`,
          left: '0 !important',
        },
      }}
    >
      <Box
        sx={{
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <List sx={{ px: open ? 2 : 1, pt: 2, flex: 1, overflowY: 'auto' }}>
          {/* Main Navigation */}
          {mainMenuItems.map((item) => (
            <ListItem key={item.id} disablePadding sx={{ display: 'block', mb: 0.5 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  minHeight: 48,
                  justifyContent: open ? 'initial' : 'center',
                  px: open ? 2.5 : 0,
                  py: 1.5,
                  borderRadius: 2,
                  backgroundColor: location.pathname === item.path ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                  borderLeft: location.pathname === item.path ? `4px solid ${item.color}` : '4px solid transparent',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 2.5 : 0,
                    justifyContent: 'center',
                    width: open ? 'auto' : '100%',
                    color: location.pathname === item.path ? item.color : theme.colors.text.white,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    opacity: open ? 1 : 0,
                    '& .MuiTypography-root': {
                      fontWeight: location.pathname === item.path ? 600 : 400,
                      fontSize: '0.95rem',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}

          {/* Spaces Section */}
          {open && (
            <Box sx={{ mt: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 2.5,
                  mb: 1,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Spaces
                </Typography>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  <Tooltip title="Create Space">
                    <IconButton
                      size="small"
                      onClick={() => navigate('/spaces/create')}
                      sx={{ color: 'rgba(255, 255, 255, 0.5)', '&:hover': { color: '#fff' } }}
                    >
                      <Add fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <IconButton
                    size="small"
                    onClick={() => toggleSection('spaces')}
                    sx={{ color: 'rgba(255, 255, 255, 0.5)' }}
                  >
                    {openSections.spaces ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                  </IconButton>
                </Box>
              </Box>

              <Collapse in={openSections.spaces}>
                {spaces.map((space) => (
                  <ListItem key={space.id} disablePadding sx={{ display: 'block', mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => navigate(`/spaces/${space.id}`)}
                      sx={{
                        minHeight: 44,
                        px: 2.5,
                        py: 1,
                        borderRadius: 2,
                        ml: 1,
                        backgroundColor: location.pathname.includes(`/spaces/${space.id}`) 
                          ? 'rgba(255, 255, 255, 0.15)' 
                          : 'transparent',
                        borderLeft: location.pathname.includes(`/spaces/${space.id}`) 
                          ? `3px solid ${space.color}` 
                          : '3px solid transparent',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: 2,
                          color: location.pathname.includes(`/spaces/${space.id}`) 
                            ? space.color 
                            : theme.colors.text.white,
                          '& .MuiSvgIcon-root': { fontSize: '1.2rem' },
                        }}
                      >
                        {getSpaceIcon(space.icon)}
                      </ListItemIcon>
                      <ListItemText
                        primary={space.name}
                        sx={{
                          '& .MuiTypography-root': {
                            fontWeight: location.pathname.includes(`/spaces/${space.id}`) ? 600 : 400,
                            fontSize: '0.85rem',
                          },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </Collapse>
            </Box>
          )}

          {/* Documents Section */}
          {open && (
            <Box sx={{ mt: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 2.5,
                  mb: 1,
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.5)',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}
                >
                  Documents
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => toggleSection('documents')}
                  sx={{ color: 'rgba(255, 255, 255, 0.5)' }}
                >
                  {openSections.documents ? <ExpandLess fontSize="small" /> : <ExpandMore fontSize="small" />}
                </IconButton>
              </Box>

              <Collapse in={openSections.documents}>
                {documentTypes.map((docType) => (
                  <ListItem key={docType.id} disablePadding sx={{ display: 'block', mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => navigate(docType.path)}
                      sx={{
                        minHeight: 40,
                        px: 2.5,
                        py: 1,
                        borderRadius: 2,
                        ml: 1,
                        backgroundColor: location.pathname === docType.path 
                          ? 'rgba(255, 255, 255, 0.15)' 
                          : 'transparent',
                        borderLeft: location.pathname === docType.path 
                          ? `3px solid ${docType.color}` 
                          : '3px solid transparent',
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        },
                      }}
                    >
                      <ListItemIcon
                        sx={{
                          minWidth: 0,
                          mr: 2,
                          color: location.pathname === docType.path 
                            ? docType.color 
                            : theme.colors.text.white,
                          '& .MuiSvgIcon-root': { fontSize: '1.2rem' },
                        }}
                      >
                        {docType.icon}
                      </ListItemIcon>
                      <ListItemText
                        primary={docType.label}
                        sx={{
                          '& .MuiTypography-root': {
                            fontWeight: location.pathname === docType.path ? 600 : 400,
                            fontSize: '0.85rem',
                          },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                ))}
              </Collapse>
            </Box>
          )}

          {/* KPI Dashboard Link */}
          {open && (
            <Box sx={{ mt: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  px: 2.5,
                  py: 1,
                  display: 'block',
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontWeight: 700,
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Analytics
              </Typography>
              <ListItem disablePadding sx={{ display: 'block', mb: 0.5 }}>
                <ListItemButton
                  onClick={() => navigate('/kpi-dashboard')}
                  sx={{
                    minHeight: 44,
                    px: 2.5,
                    py: 1,
                    borderRadius: 2,
                    ml: 1,
                    backgroundColor: location.pathname === '/kpi-dashboard' 
                      ? 'rgba(255, 255, 255, 0.15)' 
                      : 'transparent',
                    borderLeft: location.pathname === '/kpi-dashboard' 
                      ? `3px solid ${theme.colors.primary.light}` 
                      : '3px solid transparent',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: 2,
                      color: location.pathname === '/kpi-dashboard' 
                        ? theme.colors.primary.light 
                        : theme.colors.text.white,
                      '& .MuiSvgIcon-root': { fontSize: '1.2rem' },
                    }}
                  >
                    <BarChart />
                  </ListItemIcon>
                  <ListItemText
                    primary="KPI Dashboard"
                    sx={{
                      '& .MuiTypography-root': {
                        fontWeight: location.pathname === '/kpi-dashboard' ? 600 : 400,
                        fontSize: '0.85rem',
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            </Box>
          )}
        </List>

        {/* Settings at bottom */}
        {open && (
          <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
            <ListItemButton
              onClick={() => navigate('/admin')}
              sx={{
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 0, mr: 2, color: theme.colors.text.white }}>
                <Settings />
              </ListItemIcon>
              <ListItemText
                primary="Administration"
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '0.85rem',
                  },
                }}
              />
            </ListItemButton>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default Sidebar;
