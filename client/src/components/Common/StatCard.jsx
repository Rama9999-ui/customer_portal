import { Box, Typography, Paper } from '@mui/material';
import { TrendingUp, TrendingDown, TrendingFlat } from '@mui/icons-material';
import { theme } from '@theme/theme';

/**
 * Stat Card Component
 * Displays a single statistic with optional trend indicator
 */

const StatCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  color = theme.colors.primary.main,
  trend,
  trendValue,
  onClick,
}) => {
  const getTrendIcon = () => {
    if (!trend) return null;
    switch (trend) {
      case 'up':
        return <TrendingUp sx={{ color: theme.colors.success.main, fontSize: 16 }} />;
      case 'down':
        return <TrendingDown sx={{ color: theme.colors.error.main, fontSize: 16 }} />;
      default:
        return <TrendingFlat sx={{ color: theme.colors.secondary.main, fontSize: 16 }} />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return theme.colors.success.main;
      case 'down':
        return theme.colors.error.main;
      default:
        return theme.colors.secondary.main;
    }
  };

  return (
    <Paper
      onClick={onClick}
      sx={{
        p: 3,
        borderRadius: theme.borderRadius.lg,
        border: `1px solid ${theme.colors.grey[200]}`,
        background: theme.colors.background.paper,
        transition: 'all 0.3s ease',
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': onClick ? {
          boxShadow: theme.shadows.lg,
          transform: 'translateY(-4px)',
          borderColor: color,
        } : {},
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box>
          <Typography
            variant="body2"
            sx={{
              color: theme.colors.text.secondary,
              fontWeight: 500,
              mb: 1,
              textTransform: 'uppercase',
              fontSize: '0.75rem',
              letterSpacing: '0.5px',
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: theme.colors.text.primary,
              mb: 0.5,
            }}
          >
            {value}
          </Typography>
          {(subtitle || trendValue) && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {getTrendIcon()}
              <Typography
                variant="body2"
                sx={{
                  color: trendValue ? getTrendColor() : theme.colors.text.secondary,
                  fontWeight: trendValue ? 600 : 400,
                }}
              >
                {trendValue || subtitle}
              </Typography>
            </Box>
          )}
        </Box>
        {Icon && (
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: theme.borderRadius.lg,
              backgroundColor: `${color}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon sx={{ color, fontSize: 24 }} />
          </Box>
        )}
      </Box>
    </Paper>
  );
};

export default StatCard;
