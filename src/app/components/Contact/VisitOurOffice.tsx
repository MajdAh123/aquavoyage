// pages/visit.js
import React from 'react';
import { Box, Grid, Typography, Card, CardContent } from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import themeColor from '@/app/constant/color';

const VisitOurOffice = () => {
  return (
    <Box padding={"60px 20px"}>
      <Grid container spacing={4} justifyContent="center" alignItems="center">
        {/* Left Section: About Availability */}
        <Grid item xs={12} md={6} justifyItems={"center"}>
          <Box maxWidth={500}>
            <Typography variant="h4" gutterBottom color={themeColor.secondary.light}>
              We Are Always Available
            </Typography>
            <Typography mt={4} fontSize={15} color="#333333">
              We are here for you 24/7! Whether you need assistance, have questions about our services, 
              or want to make a booking, you can reach us anytime. Our team is always ready to help, 
              ensuring a seamless experience whenever you need it.
            </Typography>
          </Box>
        </Grid>

        {/* Right Section: 24/7 Availability Box */}
        <Grid item xs={12} md={6} justifyItems={"center"}>
          <Card
            sx={{
              md: 6,
              backgroundColor: '#173d87',
              color: 'white',
              borderRadius: '20px',
              padding: '20px 50px',
            }}
          >
            <CardContent>
              <Typography variant="h5" gutterBottom sx={{ marginBottom: '20px' }}>
                Available 24/7
              </Typography>

              <Typography variant="body1" display="flex" alignItems="center">
                <AccessTimeIcon sx={{ marginRight: '15px', color: themeColor.primary.main }} />
                We are available anytime, day or night.
              </Typography>

              <Box width={1} my={1} height={"0.9px"} sx={{ backgroundColor: themeColor.white.main }}></Box>

              <Typography variant="body1" display="flex" alignItems="center">
                <AccessTimeIcon sx={{ marginRight: '15px', color: themeColor.primary.main }} />
                Contact us whenever you need assistance.
              </Typography>
              
              <Box width={1} my={1} height={"0.9px"} sx={{ backgroundColor: themeColor.white.main }}></Box>

              <Typography variant="body1" display="flex" alignItems="center">
                <AccessTimeIcon sx={{ marginRight: '15px', color: themeColor.primary.main }} />
                Your convenience is our priority.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default VisitOurOffice;
