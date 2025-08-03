import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import themeColor from "../../constant/color"; // Adjust the path to your project structure
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";

const Header = () => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
        alignItems: "center",
        backgroundColor: themeColor.secondary.main,
        color: themeColor.white.main,
        padding: "10px 20px",
        gap: { xs: "20px", md: "10px" }, // Larger gap for mobile view
      }}
    >
      {/* Left Section: Social Links */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", md: "flex-start" },
          gap: "15px",
          flexWrap: { xs: "wrap", md: "nowrap" }, // Wrap items in mobile view
        }}
      >
        <Link
          href="#"
          color="inherit"
          underline="none"
          sx={{
            display: "flex",
            gap: "5px",
            fontSize: { xs: "12px", md: "14px" },
          }}
        >
          <InstagramIcon fontSize="small" />
          <Typography sx={{ fontSize: { xs: "12px", md: "14px" } }}>
            official.aquavoyage
          </Typography>
        </Link>
        <Link
          href="#"
          color="inherit"
          underline="none"
          sx={{
            display: "flex",
            gap: "5px",
            fontSize: { xs: "12px", md: "14px" },
          }}
        >
          <TwitterIcon fontSize="small" />
          <Typography sx={{ fontSize: { xs: "12px", md: "14px" } }}>
            aquavoyage
          </Typography>
        </Link>
      </Box>

      {/* Right Section: Contact Info */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: { xs: "center", md: "flex-end" },
          gap: { xs: "20px", md: "15px" }, // Larger gap for mobile view
          flexWrap: { xs: "wrap", md: "nowrap" }, // Wrap items in mobile view
        }}
      >
        <Link
          href="tel:+971 55 461 5535"
          color="inherit"
          underline="none"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: { xs: "12px", md: "14px" },
          }}
        >
          <PhoneIcon fontSize="small" />
          <Typography sx={{ fontSize: { xs: "12px", md: "14px" } }}>
          +971 55 461 5535
          </Typography>
        </Link>
        <Link
          href="mailto:support@aquavoyage-uae.com"
          color="inherit"
          underline="none"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: { xs: "12px", md: "14px" },
          }}
        >
          <EmailIcon fontSize="small" />
          <Typography sx={{ fontSize: { xs: "12px", md: "14px" } }}>
          support@aquavoyage-uae.com
          </Typography>
        </Link>
      </Box>
    </Box>
  );
};

export default Header;
