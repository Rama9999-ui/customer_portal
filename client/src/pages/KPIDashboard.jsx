import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Refresh,
  TrendingUp,
  TrendingDown,
  AccessTime,
  CheckCircle,
  Error,
  Warning,
  Speed,
  Storage,
  Security,
  CloudQueue,
  BugReport,
  Schedule,
  Backup,
} from '@mui/icons-material';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { theme } from '@theme/theme';
import { StatCard } from '@components/Common';

/**
 * KPI Dashboard Page
 * Displays KPIs from various data sources
 */

// Mock data for charts
const serviceNowData = [
  { month: 'Jan', incidents: 45, resolved: 42, avgResolution: 4.2 },
  { month: 'Feb', incidents: 52, resolved: 48, avgResolution: 3.8 },
  { month: 'Mar', incidents: 38, resolved: 37, avgResolution: 3.5 },
  { month: 'Apr', incidents: 41, resolved: 40, avgResolution: 3.2 },
  { month: 'May', incidents: 35, resolved: 35, avgResolution: 2.9 },
  { month: 'Jun', incidents: 29, resolved: 29, avgResolution: 2.5 },
];

const datadogData = [
  { time: '00:00', cpu: 45, memory: 62, latency: 120 },
  { time: '04:00', cpu: 32, memory: 58, latency: 95 },
  { time: '08:00', cpu: 68, memory: 72, latency: 145 },
  { time: '12:00', cpu: 75, memory: 78, latency: 165 },
  { time: '16:00', cpu: 82, memory: 75, latency: 180 },
  { time: '20:00', cpu: 55, memory: 65, latency: 130 },
];

const slaComplianceData = [
  { name: 'Availability', value: 99.95, target: 99.9 },
  { name: 'Response Time', value: 98.5, target: 95 },
  { name: 'Resolution Time', value: 97.2, target: 95 },
  { name: 'First Contact', value: 92.3, target: 90 },
];

const activeBatchData = [
  { name: 'Successful', value: 1245 },
  { name: 'Failed', value: 23 },
  { name: 'Running', value: 15 },
  { name: 'Pending', value: 8 },
];

const crowdstrikeData = [
  { category: 'Critical', count: 2, resolved: 2 },
  { category: 'High', count: 8, resolved: 7 },
  { category: 'Medium', count: 24, resolved: 22 },
  { category: 'Low', count: 45, resolved: 43 },
];

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#0693e3'];

const KPIDashboard = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            KPI Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Real-time metrics from SNOW, DataDog, TSOC, Active Batch, CrowdStrike, Azure DevOps, and SFTP
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              label="Time Range"
            >
              <MenuItem value="24h">Last 24 Hours</MenuItem>
              <MenuItem value="7d">Last 7 Days</MenuItem>
              <MenuItem value="30d">Last 30 Days</MenuItem>
              <MenuItem value="90d">Last 90 Days</MenuItem>
            </Select>
          </FormControl>
          <Tooltip title="Refresh Data">
            <IconButton onClick={handleRefresh} disabled={refreshing}>
              <Refresh sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>

      {/* Data Source Status */}
      <Paper
        sx={{
          p: 2,
          mb: 3,
          borderRadius: theme.borderRadius.lg,
          border: `1px solid ${theme.colors.grey[200]}`,
        }}
      >
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <Typography variant="body2" fontWeight={600} sx={{ mr: 2 }}>
            Data Sources:
          </Typography>
          {[
            { name: 'ServiceNow', status: 'connected' },
            { name: 'DataDog', status: 'connected' },
            { name: 'TSOC', status: 'connected' },
            { name: 'Active Batch', status: 'connected' },
            { name: 'CrowdStrike', status: 'connected' },
            { name: 'Azure DevOps', status: 'connected' },
            { name: 'Azure SFTP', status: 'connected' },
          ].map((source) => (
            <Chip
              key={source.name}
              icon={<CheckCircle sx={{ fontSize: 16 }} />}
              label={source.name}
              size="small"
              sx={{
                backgroundColor: theme.colors.success.bg,
                color: theme.colors.success.main,
                '& .MuiChip-icon': { color: theme.colors.success.main },
              }}
            />
          ))}
        </Box>
      </Paper>

      {/* Summary Stats */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="SLA Compliance"
            value="99.95%"
            icon={CheckCircle}
            color={theme.colors.success.main}
            trend="up"
            trendValue="+0.05% from last month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Incidents"
            value="12"
            icon={BugReport}
            color={theme.colors.warning.main}
            trend="down"
            trendValue="-5 from yesterday"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Avg Resolution Time"
            value="2.5h"
            icon={AccessTime}
            color={theme.colors.info.main}
            trend="down"
            trendValue="-1.2h improvement"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="System Uptime"
            value="99.99%"
            icon={Speed}
            color={theme.colors.primary.main}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* ServiceNow Incidents */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  ServiceNow - Incident Trends
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Monthly incident volume and resolution
                </Typography>
              </Box>
              <Chip label="SNOW" size="small" sx={{ backgroundColor: theme.colors.info.bg }} />
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={serviceNowData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.grey[200]} />
                <XAxis dataKey="month" stroke={theme.colors.text.secondary} />
                <YAxis stroke={theme.colors.text.secondary} />
                <RechartsTooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="incidents"
                  name="Incidents"
                  stroke={theme.colors.error.main}
                  fill={`${theme.colors.error.main}30`}
                />
                <Area
                  type="monotone"
                  dataKey="resolved"
                  name="Resolved"
                  stroke={theme.colors.success.main}
                  fill={`${theme.colors.success.main}30`}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* SLA Compliance */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                SLA Compliance
              </Typography>
              <Chip label="SLA" size="small" sx={{ backgroundColor: theme.colors.success.bg }} />
            </Box>
            {slaComplianceData.map((item) => (
              <Box key={item.name} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2">{item.name}</Typography>
                  <Typography variant="body2" fontWeight={600} color={item.value >= item.target ? 'success.main' : 'error.main'}>
                    {item.value}%
                  </Typography>
                </Box>
                <Box sx={{ height: 8, backgroundColor: theme.colors.grey[200], borderRadius: 4, overflow: 'hidden' }}>
                  <Box
                    sx={{
                      width: `${item.value}%`,
                      height: '100%',
                      backgroundColor: item.value >= item.target ? theme.colors.success.main : theme.colors.warning.main,
                      borderRadius: 4,
                    }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary">
                  Target: {item.target}%
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* DataDog Metrics */}
        <Grid item xs={12} md={6}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  DataDog - Infrastructure Metrics
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  CPU, Memory, and Latency over 24 hours
                </Typography>
              </Box>
              <Chip label="DataDog" size="small" sx={{ backgroundColor: '#632CA6', color: '#fff' }} />
            </Box>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={datadogData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.grey[200]} />
                <XAxis dataKey="time" stroke={theme.colors.text.secondary} />
                <YAxis stroke={theme.colors.text.secondary} />
                <RechartsTooltip />
                <Legend />
                <Line type="monotone" dataKey="cpu" name="CPU %" stroke={theme.colors.primary.main} strokeWidth={2} />
                <Line type="monotone" dataKey="memory" name="Memory %" stroke={theme.colors.success.main} strokeWidth={2} />
                <Line type="monotone" dataKey="latency" name="Latency (ms)" stroke={theme.colors.warning.main} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Active Batch Jobs */}
        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                Active Batch
              </Typography>
              <Chip label="Batch" size="small" sx={{ backgroundColor: theme.colors.info.bg }} />
            </Box>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={activeBatchData}
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {activeBatchData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
              {activeBatchData.map((item, index) => (
                <Box key={item.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: COLORS[index] }} />
                  <Typography variant="caption">{item.name}: {item.value}</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* CrowdStrike Security */}
        <Grid item xs={12} md={3}>
          <Paper
            sx={{
              p: 3,
              borderRadius: theme.borderRadius.lg,
              border: `1px solid ${theme.colors.grey[200]}`,
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={600}>
                CrowdStrike
              </Typography>
              <Chip label="Security" size="small" sx={{ backgroundColor: '#ff2d20', color: '#fff' }} />
            </Box>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={crowdstrikeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={theme.colors.grey[200]} />
                <XAxis type="number" stroke={theme.colors.text.secondary} />
                <YAxis type="category" dataKey="category" stroke={theme.colors.text.secondary} width={60} />
                <RechartsTooltip />
                <Bar dataKey="count" name="Total" fill={theme.colors.error.light} />
                <Bar dataKey="resolved" name="Resolved" fill={theme.colors.success.main} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Azure DevOps */}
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
                Azure DevOps - Deployments
              </Typography>
              <Chip label="DevOps" size="small" sx={{ backgroundColor: '#0078d4', color: '#fff' }} />
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="success.main">47</Typography>
                  <Typography variant="body2" color="text.secondary">Successful Deploys</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="error.main">3</Typography>
                  <Typography variant="body2" color="text.secondary">Failed Deploys</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="primary.main">15m</Typography>
                  <Typography variant="body2" color="text.secondary">Avg MTTR</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="info.main">94%</Typography>
                  <Typography variant="body2" color="text.secondary">Success Rate</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Azure SFTP */}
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
                Azure SFTP - File Transfers
              </Typography>
              <Chip label="SFTP" size="small" sx={{ backgroundColor: theme.colors.success.bg }} />
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="primary.main">1,234</Typography>
                  <Typography variant="body2" color="text.secondary">Files Transferred</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="success.main">99.8%</Typography>
                  <Typography variant="body2" color="text.secondary">Success Rate</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="info.main">2.4GB</Typography>
                  <Typography variant="body2" color="text.secondary">Total Volume</Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center', p: 2, backgroundColor: theme.colors.grey[50], borderRadius: theme.borderRadius.md }}>
                  <Typography variant="h3" fontWeight={700} color="warning.main">3</Typography>
                  <Typography variant="body2" color="text.secondary">Failed Transfers</Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KPIDashboard;
