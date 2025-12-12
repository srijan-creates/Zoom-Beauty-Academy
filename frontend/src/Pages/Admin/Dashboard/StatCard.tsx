import React from 'react';
import { Paper, Box, Typography } from '@mui/material';
import type { IconType } from 'react-icons';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: IconType;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, color }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 4,
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px -10px rgba(0, 0, 0, 0.15)',
          borderColor: 'transparent',
        },
      }}
    >
      <Box>
        <Typography 
            variant="overline" 
            color="text.secondary" 
            sx={{ fontWeight: 600, letterSpacing: 1.2, fontSize: '0.75rem' }}
        >
          {title}
        </Typography>
        <Typography variant="h3" sx={{ fontWeight: 700, mt: 0.5 }}>
          {value}
        </Typography>
      </Box>
      <Box
        sx={{
          bgcolor: color,
          borderRadius: '50%',
          width: 64,
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`,
          boxShadow: `0 8px 16px -4px ${color}66`,
        }}
      >
        <Icon size={32} color="#fff" />
      </Box>
    </Paper>
  );
};

export default StatCard;
