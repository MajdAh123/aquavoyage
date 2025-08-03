import React from "react";
import ResponsiveAppBar from "../appbar";
import { Box } from "@mui/material";
import Footer from "./Footer";


const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Box maxWidth="xl"  sx={{mx:"auto"}}>
      <ResponsiveAppBar  />
      <Box pt={{xs:"140px",sm:"110px"}}>
      <main  style={{
        
          // maxWidth: "190px", // Optional: Set a maximum width for the content
          // width: "100vw", // Ensure it takes full width within maxWidth
        }}>{children}</main>
        </Box>
        <Footer />
    </Box>
  );
};

export default Layout;
