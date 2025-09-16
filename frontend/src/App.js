import React, { useState, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import {
  createTheme,
  ThemeProvider,
  CssBaseline,
  Button,
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TableSortLabel,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Toolbar,
  AppBar,
  Switch,
  Input,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

const drawerWidth = 240;

// ----------- Welcome Page -----------
function Welcome() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        backgroundImage: `url("/METRO-RAIL-BACKGROUND.jpg")`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(135deg,rgba(33,150,243,0.75) 10%,rgba(33,203,243,0.6) 90%)',
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          p: 6,
          bgcolor: 'rgba(255,255,255,0.9)',
          borderRadius: 4,
          boxShadow: 6,
          textAlign: 'center',
          position: 'relative',
          zIndex: 2,
          maxWidth: 480,
        }}
      >
        <Typography variant="h3" fontWeight={700} gutterBottom color="primary">
          Welcome to KMRL Train Scheduler
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Professional, Efficient, AI-driven Metro Train Induction
          <br />
          Plan, monitor, and automate fleet deployment effortlessly.
        </Typography>
        <Button
          variant="contained"
          size="large"
          color="primary"
          sx={{ mt: 2, px: 5, borderRadius: 4, fontWeight: 'bold', fontSize: 18 }}
          onClick={() => navigate('/dashboard')}
        >
          Start
        </Button>
      </Box>
    </Box>
  );
}

// ----------- Dashboard Page -----------
function Dashboard() {
  const [darkMode, setDarkMode] = useState(true);
  const [trains, setTrains] = useState([]);
  const [filters, setFilters] = useState({
    status: 'All',
    fitness: 'All',
    jobCard: 'All',
    recommendation: 'All',
  });
  const [orderBy, setOrderBy] = useState('');
  const [order, setOrder] = useState('asc');
  const [mobileOpen, setMobileOpen] = useState(false);

  const darkTheme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
    },
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await fetch('http://127.0.0.1:5000/upload', {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      const data = await response.json();
      setTrains(data);
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  const getRecommendation = (train) => {
    const fitness = train['Fitness Certificate'] || train.fitness;
    const jobCard = train['Job Card Status'] || train.jobCard;
    const mileage = parseInt(train['Mileage'] || train.mileage, 10) || 0;
    if (fitness === 'Expired' || jobCard === 'Open') {
      return 'Maintenance';
    } else if (mileage > 15000) {
      return 'Standby';
    } else {
      return 'Service';
    }
  };

  const filteredTrains = useMemo(() => {
    return trains.filter((train) => {
      const rec = getRecommendation(train);
      if (filters.status !== 'All' && (train['Status'] || train.status) !== filters.status)
        return false;
      if (
        filters.fitness !== 'All' &&
        (train['Fitness Certificate'] || train.fitness) !== filters.fitness
      )
        return false;
      if (
        filters.jobCard !== 'All' &&
        (train['Job Card Status'] || train.jobCard) !== filters.jobCard
      )
        return false;
      if (filters.recommendation !== 'All' && rec !== filters.recommendation) return false;
      return true;
    });
  }, [trains, filters]);

  const sortedTrains = useMemo(() => {
    if (!orderBy) return filteredTrains;
    return [...filteredTrains].sort((a, b) => {
      const aVal =
        a[orderBy] || a[orderBy.charAt(0).toUpperCase() + orderBy.slice(1)] || '';
      const bVal =
        b[orderBy] || b[orderBy.charAt(0).toUpperCase() + orderBy.slice(1)] || '';
      if (!isNaN(parseFloat(aVal)) && !isNaN(parseFloat(bVal))) {
        return order === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return order === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
  }, [filteredTrains, orderBy, order]);

  const handleSortRequest = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const drawer = (
    <div>
      <Toolbar sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img
          src="/logo192.png"
          alt="KMRL Logo"
          style={{ maxWidth: '180px', maxHeight: '60px' }}
        />
      </Toolbar>
      <List>
        {['Dashboard', 'Settings', 'Reports', 'Help'].map((text) => (
          <ListItem button key={text}>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          minHeight: '100vh',
          backgroundImage: `url("/METRO-RAIL-BACKGROUND.jpg")`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <Box
          sx={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(135deg,rgba(10,10,32,0.8) 0%,rgba(33,203,243,0.25) 100%)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        />
        <Box sx={{ display: 'flex', flexGrow: 1, zIndex: 1 }}>
          <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
            <Toolbar>
              <IconButton
                color="inherit"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
              <Typography variant="h6" noWrap>
                KMRL Train Induction Dashboard
              </Typography>
              <Box sx={{ flexGrow: 1 }} />
              <Typography component="div" sx={{ mr: 2 }}>
                Dark Mode
                <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
              </Typography>
              <Input
                type="file"
                inputProps={{ accept: '.csv' }}
                onChange={handleFileUpload}
                sx={{ color: 'white' }}
              />
            </Toolbar>
          </AppBar>

          <Box
            component="nav"
            sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
            aria-label="sidebar navigation"
          >
            <Drawer
              variant="temporary"
              open={mobileOpen}
              onClose={handleDrawerToggle}
              ModalProps={{
                keepMounted: true,
              }}
              sx={{
                display: { xs: 'block', sm: 'none' },
                '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
              }}
            >
              {drawer}
            </Drawer>
            <Drawer
              variant="permanent"
              sx={{
                display: { xs: 'none', sm: 'block' },
                '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
              }}
              open
            >
              {drawer}
            </Drawer>
          </Box>

          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 3,
              width: { sm: `calc(100% - ${drawerWidth}px)` },
              marginTop: '64px',
              zIndex: 2,
            }}
          >
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
              {['status', 'fitness', 'jobCard', 'recommendation'].map((field) => {
                const labelMap = {
                  status: 'Status',
                  fitness: 'Fitness',
                  jobCard: 'Job Card',
                  recommendation: 'Recommendation',
                };
                const optionsMap = {
                  status: ['All', 'Active', 'Standby', 'Maintenance'],
                  fitness: ['All', 'Valid', 'Expired'],
                  jobCard: ['All', 'Closed', 'Open'],
                  recommendation: ['All', 'Service', 'Standby', 'Maintenance'],
                };
                return (
                  <FormControl
                    key={field}
                    sx={{ minWidth: 140 }}
                    size="small"
                    variant="outlined"
                  >
                    <InputLabel>{labelMap[field]}</InputLabel>
                    <Select
                      label={labelMap[field]}
                      value={filters[field]}
                      onChange={(event) =>
                        setFilters((prev) => ({ ...prev, [field]: event.target.value }))
                      }
                    >
                      {optionsMap[field].map((opt) => (
                        <MenuItem key={opt} value={opt}>
                          {opt}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                );
              })}
            </Box>

            <TableContainer component={Paper} sx={{ maxHeight: '70vh', zIndex: 3 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    {[
                      { id: 'Train ID', key: 'Train ID' },
                      { id: 'Status', key: 'Status' },
                      { id: 'Mileage', key: 'Mileage' },
                      { id: 'Fitness Certificate', key: 'Fitness Certificate' },
                      { id: 'Job Card Status', key: 'Job Card Status' },
                      { id: 'AI Recommendation', key: 'recommendation' },
                    ].map(({ id, key }) => (
                      <TableCell key={key} sortDirection={orderBy === key ? order : false}>
                        <TableSortLabel
                          active={orderBy === key}
                          direction={orderBy === key ? order : 'asc'}
                          onClick={() => {
                            const isAsc = orderBy === key && order === 'asc';
                            setOrder(isAsc ? 'desc' : 'asc');
                            setOrderBy(key);
                          }}
                        >
                          {id}
                        </TableSortLabel>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sortedTrains.map((train, index) => {
                    const isExpired = (train['Fitness Certificate'] || train.fitness) === 'Expired';
                    const isJobCardOpen = (train['Job Card Status'] || train.jobCard) === 'Open';
                    const recommendation = getRecommendation(train);

                    return (
                      <TableRow
                        key={index}
                        sx={{
                          backgroundColor: isExpired || isJobCardOpen ? '#ffcccc' : 'inherit',
                        }}
                      >
                        <TableCell>{train['Train ID'] || train.id}</TableCell>
                        <TableCell>{train['Status'] || train.status}</TableCell>
                        <TableCell>{train['Mileage'] || train.mileage}</TableCell>
                        <TableCell>
                          {train['Fitness Certificate'] || train.fitness}
                          {isExpired && (
                            <span
                              style={{
                                color: 'red',
                                fontWeight: 'bold',
                                marginLeft: 8,
                              }}
                            >
                              ⛔
                            </span>
                          )}
                        </TableCell>
                        <TableCell>{train['Job Card Status'] || train.jobCard}</TableCell>
                        <TableCell>{recommendation}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            <Typography variant="body2" sx={{ marginTop: 1 }}>
              Upload a CSV file with columns: Train ID, Status, Mileage, Fitness Certificate, Job Card Status
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default function RootApp() {
  const darkTheme = createTheme({
    palette: { mode: 'dark' }
  });
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

