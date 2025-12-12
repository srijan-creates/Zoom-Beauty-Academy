import React, { useState, useEffect } from 'react';
import { Typography, Grid, Box } from '@mui/material';
import { 
  MdMiscellaneousServices, 
  MdSchool, 
  MdArticle, 
  MdPhotoLibrary 
} from 'react-icons/md';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement 
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import api from '../../utils/axios';
import StatCard from './Dashboard/StatCard';
import Loading from '../../components/Loading/Loading';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    services: 0,
    courses: 0,
    blogs: 0,
    gallery: 0
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [servicesRes, coursesRes, blogsRes, galleryRes] = await Promise.all([
        api.get('/services'),
        api.get('/course'),
        api.get('/blog'),
        api.get('/gallery')
      ]);

      setStats({
        services: servicesRes.data.data?.length || 0,
        courses: coursesRes.data.data?.length || 0,
        blogs: blogsRes.data.data?.length || 0,
        gallery: galleryRes.data.data?.length || 0
      });
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const barData = {
    labels: ['Services', 'Courses', 'Blogs', 'Gallery'],
    datasets: [
      {
        label: 'Total Items',
        data: [stats.services, stats.courses, stats.blogs, stats.gallery],
        backgroundColor: [
          'rgba(236, 0, 140, 0.7)', // Primary #EC008C
          'rgba(168, 0, 99, 0.7)',  // Secondary #A80063
          'rgba(21, 101, 192, 0.7)', // Blue #1565C0
          'rgba(123, 31, 162, 0.7)', // Purple #7B1FA2
        ],
        borderColor: [
          '#EC008C',
          '#A80063',
          '#1565C0',
          '#7B1FA2',
        ],
        borderWidth: 1,
        borderRadius: 8,
      },
    ],
  };

  const doughnutData = {
    labels: ['Services', 'Courses', 'Blogs', 'Gallery'],
    datasets: [
      {
        label: 'Distribution',
        data: [stats.services, stats.courses, stats.blogs, stats.gallery],
        backgroundColor: [
            '#EC008C',
            '#A80063',
            '#1565C0',
            '#7B1FA2'
        ],
        hoverOffset: 4
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Content Distribution',
      },
    },
    scales: {
        y: {
            beginAtZero: true
        }
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4">
      <Box>
        <Loading open={loading} />
        <Box sx={{ mb: 5 }}>
          <Typography variant="h3" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1, fontSize: { xs: '2rem', md: '3rem' } }}>Dashboard Overview</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
            Welcome back, Admin! Here is your content performance at a glance.
          </Typography>
        </Box>

        {/* KPI Cards */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard title="Services" value={stats.services} icon={MdMiscellaneousServices} color="#EC008C" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
              <StatCard title="Courses" value={stats.courses} icon={MdSchool} color="#A80063" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
              <StatCard title="Blogs" value={stats.blogs} icon={MdArticle} color="#1565C0" />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
              <StatCard title="Gallery Items" value={stats.gallery} icon={MdPhotoLibrary} color="#7B1FA2" />
          </Grid>
        </Grid>

        {/* Charts Section */}
        {/* Charts Section */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
              <Box 
                sx={{ 
                  p: 4, 
                  bgcolor: 'background.paper', 
                  borderRadius: 4, 
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%'
                }}
              >
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: 'text.secondary' }}>Content Statistics</Typography>
                  <Bar options={options} data={barData} />
              </Box>
          </Grid>
          <Grid item xs={12} md={4}>
              <Box 
                sx={{ 
                  p: 4, 
                  bgcolor: 'background.paper', 
                  borderRadius: 4, 
                  border: '1px solid',
                  borderColor: 'divider',
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  justifyContent: 'center' 
                }}
              >
                   <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: 'text.secondary' }}>Composition</Typography>
                   <Box sx={{ width: '100%', maxWidth: 300 }}>
                      <Doughnut data={doughnutData} />
                   </Box>
              </Box>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default AdminDashboard;
