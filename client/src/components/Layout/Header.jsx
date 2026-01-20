import { 
  AppBar, 
  Toolbar, 
  IconButton, 
  Typography, 
  Box, 
  Avatar, 
  Menu, 
  MenuItem, 
  Divider, 
  ListItemIcon, 
  ListItemText,
  InputBase,
  Paper,
  Chip,
} from '@mui/material';
import { 
  Menu as MenuIcon, 
  Logout, 
  Person, 
  Settings,
  Search,
  Add,
  Notifications,
  Help,
} from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { theme } from '@theme/theme';
import { useAuth } from '@contexts/AuthContext';

/**
 * Header Component - Customer Portal
 * Matches Sapiens Portal styling
 */

const Header = ({ onMenuClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const getUserInitials = (username) => {
    if (!username) return 'U';
    return username.charAt(0).toUpperCase();
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: 1401,
        backgroundColor: theme.colors.background.sidebar,
        borderBottom: 'none !important',
        height: theme.layout.headerHeight,
        boxShadow: theme.shadows.md,
      }}
    >
      <Toolbar 
        sx={{ 
          height: '100%',
          minHeight: `${theme.layout.headerHeight} !important`,
          px: '16px !important',
        }}
      >
        <IconButton
          edge="start"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ 
            mr: 2,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <MenuIcon />
        </IconButton>

        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '-0.02em',
            fontSize: '1.5rem',
            cursor: 'pointer',
          }}
          onClick={() => navigate('/')}
        >
          Customer Portal
        </Typography>

        <Chip
          label="Knowledge Base"
          size="small"
          sx={{
            ml: 2,
            fontWeight: 600,
            fontSize: '0.75rem',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.3)',
          }}
        />

        <Box sx={{ flexGrow: 1 }} />

        {/* Search Bar */}
        <Paper
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: 400,
            maxWidth: '40%',
            height: 40,
            px: 2,
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: 2,
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
            },
            '&:focus-within': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              borderColor: 'rgba(255, 255, 255, 0.4)',
            },
          }}
          elevation={0}
        >
          <Search sx={{ color: 'rgba(255, 255, 255, 0.7)', mr: 1 }} />
          <InputBase
            placeholder="Search pages, spaces, documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleSearch}
            sx={{
              flex: 1,
              color: '#ffffff',
              '& ::placeholder': {
                color: 'rgba(255, 255, 255, 0.5)',
                opacity: 1,
              },
            }}
          />
        </Paper>

        <Box sx={{ flexGrow: 1 }} />

        {/* Create Button */}
        <IconButton
          onClick={() => navigate('/create')}
          sx={{ 
            mr: 1,
            color: '#ffffff',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
            },
          }}
        >
          <Add />
        </IconButton>

        {/* Notifications */}
        <IconButton
          sx={{ 
            mr: 1,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <Notifications />
        </IconButton>

        {/* Help */}
        <IconButton
          sx={{ 
            mr: 1,
            color: '#ffffff',
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <Help />
        </IconButton>

        {/* User Menu */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {user && (
            <Box sx={{ textAlign: 'right', mr: 1, display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600} color="#ffffff">
                {user.username}
              </Typography>
              <Typography variant="caption" color="rgba(255, 255, 255, 0.7)">
                {user.role}
              </Typography>
            </Box>
          )}
          
          <IconButton
            edge="end"
            onClick={handleMenuOpen}
            sx={{ 
              color: '#ffffff',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            <Avatar 
              sx={{ 
                width: 36, 
                height: 36,
                backgroundColor: theme.colors.primary.light,
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              {getUserInitials(user?.username)}
            </Avatar>
          </IconButton>
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          PaperProps={{
            elevation: 0,
            sx: {
              overflow: 'visible',
              filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.1))',
              mt: 1.5,
              borderRadius: 2,
              minWidth: 200,
            },
          }}
        >
          <MenuItem onClick={() => { handleMenuClose(); navigate('/profile'); }} sx={{ py: 1.5 }}>
            <ListItemIcon>
              <Person fontSize="small" />
            </ListItemIcon>
            <ListItemText>Profile</ListItemText>
          </MenuItem>

          <MenuItem onClick={() => { handleMenuClose(); navigate('/settings'); }} sx={{ py: 1.5 }}>
            <ListItemIcon>
              <Settings fontSize="small" />
            </ListItemIcon>
            <ListItemText>Settings</ListItemText>
          </MenuItem>

          <Divider />

          <MenuItem onClick={handleLogout} sx={{ py: 1.5, color: theme.colors.error.main }}>
            <ListItemIcon>
              <Logout fontSize="small" sx={{ color: theme.colors.error.main }} />
            </ListItemIcon>
            <ListItemText>Logout</ListItemText>
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
