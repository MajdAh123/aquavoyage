import React from 'react';
import { Grid, Box, Typography, Link } from '@mui/material';
import themeColor from '@/app/constant/color';

const Footer = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#020713',
        color: 'white',
        padding: '2rem 0',
        // marginTop: '2rem',
      }}
    >
      <Grid container justifyContent="space-between" sx={{ maxWidth: '1300px', margin: '0 auto' ,paddingBottom:"4rem"}}>
        {/* Logo Section */}
        <Grid item xs={12} sm={6} pl={2}>
        <Link href={"/"} >
            <Box
              component="img"
              sx={{
                objectFit: "contain",
                display: "flex",
                color:themeColor.white.main,
                height: { xs: 100, md: 115 },
              }}
              alt="logo"
              src="/static/images/Logo.svg"
            />
          </Link>
        </Grid>

        {/* Links - Company */}
        <Grid item sm={6} flexDirection={{xs:"column",sm:"row"}} display={"flex"} justifyContent={"space-between"} pl={{xs:"20px"}} pt={{xs:"30px"}}  spacing={3}>
        <Grid  mr={1} >
          <Typography variant="h6" sx={{ marginBottom: '1rem', fontWeight: '400',fontFamily:"unna" }}>
            Company
          </Typography>
          <Box>
            <Link href="/" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              Home
            </Link>
            <Link href="/about-us" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              About us
            </Link>
            <Link href="/faq" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              FAQ
            </Link>
            {/* <Link href="/contact-us" color="#9499A6" underline="hover" sx={{fontFamily:"Roboto"}}>
              Contact Us
            </Link> */}
          </Box>
        </Grid>

        {/* Links - Resources */}
        <Grid  mr={1}>
          <Typography variant="h6" sx={{ marginBottom: '1rem', fontWeight: '400',fontFamily:"unna" }}>
            Resources
          </Typography>
          <Box>
            <Link href="/gallery" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              Gallery
            </Link>
            <Link href="/yachts" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              Yacht Rental
            </Link>
            <Link href="/yatch-details" color="#9499A6" underline="hover" sx={{fontFamily:"Roboto"}}>
              Yacht Details
            </Link>
          </Box>
        </Grid>

        {/* Links - Help */}
        <Grid mr={1} >
          <Typography variant="h6" sx={{ marginBottom: '1rem', fontWeight: '400' ,fontFamily:"unna"}}>
            Help
          </Typography>
          <Box>
            <Link href="/contact-us" color="#9499A6" underline="hover" sx={{ display: 'block', marginBottom: '0.5rem',fontFamily:"Roboto" }}>
              Contact us
            </Link>
            <Link href="/policy" color="#9499A6" underline="hover" sx={{fontFamily:"Roboto"}}>
              Privacy & Policy
            </Link>
          </Box>
        </Grid>
        </Grid>
       
      </Grid>

      {/* Footer Bottom */}
      <Box sx={{ textAlign: 'center', marginTop: '3rem', borderTop: '1px solid #0A142D', paddingTop: '1rem', width:"80%", margin:"auto" }}>
        <Typography variant="body2" color="#BCC3D8" fontFamily={"DM Sans"}>
          Copyright © 2025 aquavoyage
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
