import React from "react";
import { Box, Grid, Typography } from "@mui/material";
import themeColor from "@/app/constant/color";
// import { Padding } from "@mui/static/icons-material";
import Image from 'next/image';

// Service data
const services = [
  {
    title: "Yacht Rentals",
    description:
      "Experience the freedom of the open sea by renting a luxury yacht tailored to your needs.",
    icon: "/static/icons/ship.svg",
    image: "/static/images/service1.png",
  },
  {
    title: "Private Events",
    description:
      "Host unforgettable private events on board, from weddings to corporate gatherings.",
    icon: "/static/icons/windrose.svg",
    image: "/static/images/service2.png",

  },
  {
    title: "Chartered Cruises",
    description:
      "Set sail on exclusive chartered cruises, exploring breathtaking destinations.",
    icon: "/static/icons/cruise ship.svg",
    image: "/static/images/service3.png",

  },
  {
    title: "Yacht Club",
    description:
      "Join a community of yacht enthusiasts with access to exclusive amenities and events.",
    icon: "/static/icons/lifesaver.svg",
    image: "/static/images/service4.png",

  },
];

// Reusable styles
const styles = {
  container: {
    textAlign: "center",
    padding: "40px 20px",
    backgroundColor: "#f5f7fa",
    // py:15,
  },
  sectionTitle: {
    color: themeColor.secondary.main,
    fontWeight: 400,
    fontSize: "16px"
    // fontFamily:"Roboto"
  },
  card: {
    position: "absolute",
    bottom: 20,
    mx: 3,
    mt: 10,
    borderRadius: "25px",
    padding: "20px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    cursor: "pointer",
    overflow: "hidden",
    height: "250px",

    zIndex: 1,
    transition: "transform 0.3s ease",
    "&:hover": {
      transform: "translateY(-10px)",
    },
  },
  redBox: {
    position: "absolute",
    bottom: "10px",
    left: "10px",
    width: "70px",
    // width:"95%",
    height: "70px",
    backgroundColor:themeColor.secondary.light,
    // backgroundColor: "#ff3d00",
    
    borderRadius: "15px",
    opacity: 0, // Hidden by default
    transform: "translateY(10px)", // Positioned slightly away
    transition: "all 0.4s ease",
    zIndex: 1,
  },
  icon: {
    fontSize: "40px",
    marginBottom: "16px",
    // color: "#000",
    background: themeColor.secondary.main,
    width: "50px",
    borderRadius: "12px",
    padding: "12px",
  },
  cardTitle: {
    fontWeight: 400,
    marginBottom: "8px",
    color: themeColor.white.main,
    textAlign: "left",
    fontSize: "22px"
  },
  cardDescription: {
    color: "#aaa",
    textAlign: "left",
    fontSize: "14px",
    wordSpacing: "4px"
  },
};

const ServicesSection = () => (
  <Box sx={styles.container}>
    {/* Section Header */}
    <Typography variant="subtitle1" sx={styles.sectionTitle} >
      OUR SERVICES
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 400, marginBottom: "40px", color: themeColor.black.main, mt: 5 }}>
      Your Gateway to Exceptional<br /> Boating Experiences
    </Typography>

    {/* Service Cards */}
    <Grid container spacing={4} justifyContent="center" mt={15} padding={{ xs: 2 }}>
      {services.map((service, index) => (
        <Grid item key={index} xs={12} sm={6} md={3}>
          <Box
            position="relative"
            mt={30}
            sx={{
              // backgroundImage:`url(${service.image})`,
              // backgroundColor:"red",
              "&:hover .red-box": { opacity: 1, transform: "translateY(0)" }
            }}
          >
            {/* Red Hover Box */}
            <Box className="red-box" sx={styles.redBox}></Box>

            {/* Service Card */}
            <Box sx={{
              position: "absolute",
              backgroundImage: `url(${service.image})`,
              backgroundPosition:"center",
              bottom: 20,
              mx: 3,
              mt: 10,
              borderRadius: "25px",
              padding: "20px",
              backgroundColor: "#ffffff",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              cursor: "pointer",
              overflow: "hidden",
              height: "250px",

              zIndex: 1,
              transition: "transform 0.3s ease",
              "&:hover": {
                transform: "translateY(-10px)",
              },
            }}>
              {/* Card Content */}
              <Box sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={styles.icon}>


                  <Image
                    src={service.icon}
                    alt="My Icon"
                    width={30} // Adjust the width
                    height={30} // Adjust the height
                    loading="lazy"
                  />
                </Box>
                <Typography variant="h6" sx={styles.cardTitle}>
                  {service.title}
                </Typography>
                <Typography variant="body2" sx={styles.cardDescription}>
                  {service.description}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default ServicesSection;
