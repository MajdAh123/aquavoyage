'use client';

import themeColor from '@/app/constant/color';
import { Box, Typography, Grid, useTheme } from '@mui/material';
import StepComponent from './stepComponent';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useEffect, useState } from 'react';
import React from 'react';

export default function BookingProcess() {
  const steps = [
    {
      id: 1,
      number: '01',
      title: 'Choose Your Yacht',
      description:
        'Browse our diverse collection of luxurious yachts. Use the filtering options to find the perfect yacht based on guest capacity, type, and price.',
    },
    {
      id: 2,
      number: '02',
      title: 'Select Your Booking Dates',
      description:
        'Pick the date you wish to embark on your adventure. Check yacht availability and choose the time frame that works best for you.',
    },
    {
      id: 3,
      number: '03',
      title: 'Complete Your Booking',
      description:
        'After selecting your yacht and determining your dates, fill in your booking information. Use the available convenient payment methods to finalize the process.',
    },
  ];

  const theme = useTheme();
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    // Check for small screen on the client side
    const mediaQuery = window.matchMedia(theme.breakpoints.down('sm').replace('@media ', ''));
    setIsSmallScreen(mediaQuery.matches);

    const handleResize = () => setIsSmallScreen(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleResize);

    return () => mediaQuery.removeEventListener('change', handleResize);
  }, [theme]);

  return (
    <Box sx={{ padding: '40px 40px' }}>
      <Typography variant="h4" pl={3} textAlign="start" color="#020713">
        Booking Process
      </Typography>

      <Grid container flexDirection={{xs:"column",md:"row"}} justifyContent="space-between" alignItems="center" spacing={3}>
        {steps.map((step, index) => (
          <React.Fragment key={step.id}>
            <StepComponent number={step.number} title={step.title} desc={step.description} />
            {index < steps.length - 1 && (
              <Grid
                width={65}
                height={65}
                // xs={12}
                sx={{
                  backgroundColor: themeColor.white.main,
                  borderRadius: 15,
                  border: 'solid #C8D7FF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {isSmallScreen ? (
                  <ArrowDownwardIcon
                  
                    style={{ height: 35, width: 30 }}
                    sx={{ color: themeColor.primary.main }}
                  />
                ) : (
                  <ArrowForwardIcon
                  
                    style={{ height: 35, width: 30 }}
                    sx={{ color: themeColor.primary.main }}
                  />
                )}
              </Grid>
            )}
          </React.Fragment>
        ))}
      </Grid>
    </Box>
  );
}
