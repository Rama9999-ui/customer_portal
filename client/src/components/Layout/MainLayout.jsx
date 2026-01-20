import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import Header from './Header';
import Sidebar from './Sidebar';
import { theme } from '@theme/theme';

/**
 * Main Layout Component
 * Provides the consistent layout structure across all pages
 */

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.colors.background.default }}>
      <Header onMenuClick={handleSidebarToggle} />
      <Sidebar open={sidebarOpen} />
      
      <Box
        id="main-content"
        component="main"
        sx={{
          flexGrow: 1,
          marginTop: theme.layout.headerHeight,
          marginLeft: 0,
          paddingLeft: sidebarOpen ? theme.layout.sidebarWidth : theme.layout.sidebarCollapsedWidth,
          transition: `padding-left ${theme.transitions.duration.standard} ${theme.transitions.easing.easeInOut}`,
          padding: theme.spacing[6],
          paddingTop: theme.spacing[4],
          backgroundColor: theme.colors.background.default,
          minHeight: `calc(100vh - ${theme.layout.headerHeight})`,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
