"use client";
import React, { useState, useEffect } from "react";
import { Fab, Box } from "@mui/material";
import CallIcon from "@mui/icons-material/Call";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import Image from "next/image";
import themeColor from "@/app/constant/color";
import CloseIcon from "@mui/icons-material/Close";
const FloatingActionButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const toggleFab = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/971554615535?text=${encodeURIComponent(
      "Hello there"
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+971554615535";
  };

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor;
    setIsMobile(
      /android|iphone|kindle|ipad/i.test(userAgent)
    ); // Check if device is mobile
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 100, // Main icon's initial position (y-axis)
        right: 50, // Main icon's initial position (x-axis)
        zIndex: 1000,
      }}
    >
      {/* WhatsApp Button */}
      <Fab
        onClick={handleWhatsAppClick}
       
        sx={{
          ml: 0.5,
          width:50,
          height:50,
          position: "absolute",
          backgroundColor:"transparent",
          transform: isExpanded
            ? "translate(0, -70px)" // Move upwards (y: 8)
            : "translate(0, 0)", // Collapse back to the main button
          transition: "transform 0.3s ease",
          // backgroundColor: themeColor.white.light,
          // "&:hover": { backgroundColor: "#f1f1f1" },
          visibility: isExpanded ? "visible" : "hidden", // Hide when collapsed
        }}
        aria-label="whatsapp"
      >
        <WhatsAppIcon sx={{ color: "#25D366" }} />
      </Fab>

      {/* Call Button (Only show on mobile) */}
      {isMobile && (
        <Fab
          onClick={handleCallClick}
          sx={{
            ml: 0.5,
          width:50,
          height:50,
            position: "absolute",
          backgroundColor:"transparent",
            
            transform: isExpanded
              ? "translate(0, -140px)" // Move upwards
              : "translate(0, 0)", // Collapse back to the main button
            transition: "transform 0.3s ease",
            // backgroundColor: themeColor.white.light,
            // "&:hover": { backgroundColor: "#f1f1f1" },
            visibility: isExpanded ? "visible" : "hidden", // Hide when collapsed
          }}
          aria-label="call"
        >
          <CallIcon sx={{ color: "#2196F3" }} />
        </Fab>
      )}

      {/* Main Floating Action Button */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 60,
          height: 60,
          // background: themeColor.white.main,
          backgroundColor:"transparent",
          boxShadow: "0px 4px 10px rgba(27, 36, 158, 0.8)",
          cursor: "pointer",
          borderRadius: "50%",
          overflow: "hidden",
          // "&:hover": { backgroundColor: "#9A9A9A" },
          position: "relative",
        }}
        onClick={toggleFab}
      >
       {isExpanded?(<CloseIcon style={{color:themeColor.secondary.dark}} />):(<Image
          src="/static/icons/supportFloat.png"
          alt="Support Icon"
          width={40}
          height={35}
           color={themeColor.secondary.dark}
           style={{color:themeColor.secondary.dark}}
          objectFit="contain"
          loading="lazy"
        />)} 
      </Box>
    </Box>
  );
};

export default FloatingActionButton;
