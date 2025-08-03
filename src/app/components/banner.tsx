import React from "react";
import { Box } from "@mui/material";

const ResponsiveBanner = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box
      sx={{
        position: "relative",
        // height:"800px",
        // mt:10,
        height: { xs: "500px", md: "700px" }, // Responsive height
        backgroundImage: 'url("/static/images/Background.png")', // Replace with your image URL
        backgroundSize: "cover", // Ensures the image covers the area
        backgroundPosition: "center", // Centers the image
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        objectFit:"cover"
      }}
    >
     {children}
    </Box>
  );
};

export default ResponsiveBanner;
