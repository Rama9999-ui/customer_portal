import { Card as MuiCard, CardHeader, CardContent, CardActions, Box, IconButton } from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { theme } from '@theme/theme';

/**
 * Reusable Card Component
 * Standardized card component used across all modules
 */

const Card = ({ 
  title, 
  subtitle, 
  children, 
  actions, 
  onRefresh,
  headerColor,
  loading = false,
  noPadding = false,
  ...props 
}) => {
  return (
    <MuiCard
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: theme.borderRadius.lg,
        border: `1px solid ${theme.colors.grey[200]}`,
        background: theme.colors.background.paper,
        transition: `all ${theme.transitions.duration.short}`,
        '&:hover': {
          boxShadow: theme.shadows.lg,
          transform: 'translateY(-2px)',
        },
        ...props.sx,
      }}
      {...props}
    >
      {(title || onRefresh) && (
        <CardHeader
          title={title}
          subheader={subtitle}
          sx={{
            backgroundColor: headerColor || 'transparent',
            color: headerColor ? theme.colors.text.white : 'inherit',
            '& .MuiCardHeader-subheader': {
              color: headerColor ? 'rgba(255, 255, 255, 0.7)' : 'inherit',
            },
          }}
          action={
            <Box>
              {onRefresh && (
                <IconButton 
                  onClick={onRefresh}
                  disabled={loading}
                  sx={{ color: headerColor ? theme.colors.text.white : 'inherit' }}
                >
                  <Refresh />
                </IconButton>
              )}
            </Box>
          }
        />
      )}
      
      <CardContent sx={{ flexGrow: 1, overflow: 'auto', p: noPadding ? 0 : undefined }}>
        {children}
      </CardContent>

      {actions && (
        <CardActions sx={{ padding: theme.spacing[4] }}>
          {actions}
        </CardActions>
      )}
    </MuiCard>
  );
};

export default Card;
