"use client";
import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Link from "next/link";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Button,
  Grid,
  Divider,
  Typography,
} from "@mui/material";
import themeColor from "../constant/color";
import { usePathname } from "next/navigation";
import Header from "./Layout/header";
import CloseIcon from "@mui/icons-material/Close";
// import HomeIcon from "@mui/icons-material/Home";
// import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
// import GroupsIcon from "@mui/icons-material/Groups";
// import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import DirectionsBoatOutlinedIcon from '@mui/icons-material/DirectionsBoatOutlined';
// import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
// import SailingIcon from "@mui/icons-material/Sailing";
// import SupportAgentIcon from "@mui/icons-material/SupportAgent";
// import ContactSupportOutlinedIcon from '@mui/icons-material/ContactSupportOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import AlternateEmailOutlinedIcon from '@mui/icons-material/AlternateEmailOutlined';
import { motion } from "framer-motion";

const pages = [
  { name: "home", icon: HomeOutlinedIcon },
  { name: "about us", icon: PeopleAltOutlinedIcon },
  { name: "gallery", icon: DirectionsBoatOutlinedIcon },
  { name: "contact us", icon: AlternateEmailOutlinedIcon },
];

function ResponsiveAppBar() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [activePage, setActivePage] = React.useState("home");
  const [visible, setVisible] = React.useState(true);
  const pathname = usePathname();
  // const router = useRouter();
  const lastScrollY = React.useRef(0);
  const toggleDrawer = (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
    if (event.type === "keydown" && ((event as React.KeyboardEvent).key === "Tab" || (event as React.KeyboardEvent).key === "Shift")) {
      return;
    }
    setDrawerOpen(open);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setVisible(false); // Hide app bar when scrolling down
      } else {
        setVisible(true); // Show app bar when scrolling up
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  React.useEffect(() => {
    const path = pathname === "/"
      ? "home"
      : pathname.slice(1).replace(/-/g, " ").replace(/\/$/, "").toLowerCase();
    setActivePage(path);
    console.log(path);
  }, [pathname]);

  const handleNavClick = (page: string) => {
    setActivePage(page);
    setDrawerOpen(false);
  };

  return (
    <Grid flexDirection="column" position={"fixed"} zIndex={10000} width={1} maxWidth="xl">
      {visible && <Header />}
      <AppBar
        position="static"
        sx={{
          background: visible ? themeColor.white.main : "rgba(255, 255, 255, 0.5)",
          // opacity:0.,
          borderBottom: visible ? "none" : "2px solid #183170",
          padding: { xs: "5px 0px", md: "10px 20px" },
        }}
      >
        <Container maxWidth="xl" >
          <Toolbar disableGutters>
            {/* Mobile Menu Icon */}
            <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
              <IconButton
                size="large"
                aria-label="open drawer"
                sx={{ color: themeColor.secondary.main }}
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="left"
                open={drawerOpen}
                sx={{
                  zIndex: 10001,
                  '& .MuiDrawer-paper': {
                    borderRadius: ' 0px 20px  20px 0px',
                    // background: 'linear-gradient(135deg, #1f1f2e, #2a2a3e)',
                    boxShadow: visible ? '0 10px 30px rgba(0, 0, 0, 0.5)' : 'none',

                    // padding: '20px',
                    //  width:"300px",
                    backgroundImage: `url("/static/images/drawer.jpg")`,
                    backgroundColor: "rgba(184, 184, 184, 0.73)",
                    
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                    height:"100vh",
                    // margin:"0"
                    // backgroundColor:"rgba(5, 78, 156, 0.5)"
                    // background: "linear-gradient(to bottom, #007BFF, #ffffff)",
                  },
                }}
                onClose={toggleDrawer(false)}
              >
                <Box
                  sx={{
                    width: 300,
                    // backgroundColor: themeColor.white.main,
                    // backgroundColor:"rgb(64, 131, 203)",
                    backgroundColor: "rgba(184, 184, 184, 0.74)",
                    // background: "linear-gradient(to left,rgba(5, 78, 156, 0.5),rgb(6, 24, 147))",
                    height: "100%",
                    padding: "20px 30px",

                    // borderRadius:"50px",
                    borderRadius: ' 10px 20px  20px 10px',

                  }}
                  role="presentation"
                  onClick={toggleDrawer(false)}
                  onKeyDown={toggleDrawer(false)}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      mb: 2,
                    }}
                  >
                    <IconButton
                      onClick={toggleDrawer(false)}
                      sx={{ color: themeColor.black.main }}
                    >
                      <CloseIcon />
                    </IconButton>
                  </Box>

                  <List>
                    {pages.map((page, index) => (
                      <motion.div
                        key={page.name}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.3, duration: 0.6, ease: "easeOut" }}
                        style={{
                          // backgroundColor:"blue"
                        }}
                      >
                        <ListItem key={page.name} disablePadding style={{ fontFamily: "unna" }}>
                          <Box>
                            <Box display={"flex"} flexDirection={"row"} alignContent={"center"} alignItems={"center"} sx={{
                              "&:hover": {
                                // backgroundColor:"rgba(5, 78, 156, 0.85)",
                                // borderRadius:30,
                                // textDecoration:"underline"
                                // backgroundColor:"red"
                                fontWeight: "bold"

                              },
                            }}>

                              <page.icon

                                sx={{
                                  color: activePage === page.name ? themeColor.secondary.main : "#111",
                                  // fontSize:9
                                  // fontWeight:"bold"و
                                  // strokeWidth:10

                                }}
                              />
                              <Link

                                href={`/${page.name.replace(/\s+/g, "-").toLowerCase()}`}
                                passHref
                              >
                                <ListItemText
                                  style={{ fontFamily: "unna" }}
                                  primary={page.name}
                                  primaryTypographyProps={{
                                    sx: {
                                      fontFamily: "Unna",
                                      fontWeight: activePage === page.name ? "bold" : "normal",

                                    },
                                  }}
                                  sx={{
                                    ml: 1,
                                    textAlign: "center",
                                    padding: "10px",
                                    textTransform: "uppercase",
                                    borderRadius: "8px",
                                    // fontFamily :"Unna, serif !important",
                                    // fontFamily:"unna !important",
                                    color: activePage === page.name ? themeColor.secondary.main : "#111",
                                    cursor: "pointer",

                                    fontWeight: activePage === page.name ? "bold" : "normal",
                                  }}
                                  onClick={() => handleNavClick(page.name)}
                                />
                              </Link>
                            </Box>
                            <Divider sx={{ height: "0.5px", width: "200px" ,backgroundColor: activePage === page.name ? themeColor.secondary.main :"#222"}} />
                          </Box>
                        </ListItem>
                      </motion.div>
                    ))}
                    {/* <Divider
                      sx={{
                        background: themeColor.greyColor,
                        m: "20px 100px 40px 0px",
                        height: "2px",
                        opacity: 0.3,
                      }}
                    /> */}

                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 4 * 0.3, duration: 0.6, ease: "easeOut" }}
                      style={{
                        //  backgroundColor:"red",

                        //  alignSelf:"end"

                      }}

                    >
                      <Typography
                        sx={{
                          m: "20px 0px",
                          fontFamily: "Unna",
                          fontWeight: "bold",
                          textTransform: "uppercase",
                          fontSize: "25px",
                          color: themeColor.black.main,
                          mt: 30,
                        }}
                      >
                        help
                      </Typography>
                      <Link href={"/contact-us"} passHref>
                        <Typography
                          sx={{
                            m: "10px 0px",
                            fontFamily: "unna",
                            textTransform: "uppercase",
                            fontSize: "13px",
                            color: themeColor.black.main,
                            textDecoration: "underline"
                          }}
                        >
                          Contact Us
                        </Typography>
                      </Link>
                      <Link href={"/policy"} passHref>
                        <Typography
                          sx={{
                            m: "10px 0px",
                            fontFamily: "unna",
                            fontSize: "13px",
                            textTransform: "uppercase",
                            color: themeColor.black.main,
                            textDecoration: "underline"
                          }}
                        >
                          Privacy & Policy
                        </Typography>
                      </Link>
                  {/* <Button
                    onClick={()=>{
                      router.push("/sign-up")
                    }}
                      sx={{
                        background: themeColor.primary.main,
                        color: themeColor.white.main,
                        padding: "10px 30px",
                        borderRadius: 20,
                        mt: 10,
                      }}
                    >
                      Sign Up
                    </Button> */}
                    </motion.div>
                  </List>
                </Box>
              </Drawer>
            </Box>

            {/* Centered Logo */}
            <Link href="/" passHref>
              <Box
                component="img"
                sx={{
                  objectFit: "cover",
                  display: "flex",
                  height: { xs: 60, md: 65 },
                  // backgroundColor:"red"
                }}
                alt="logo"
                src="/static/images/Logo.svg"
              />
            </Link>

            {/* Desktop Navigation */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex", justifyContent: "center" },
              }}
            >
              {pages.map((page) => (
                <Link
                  key={page.name}
                  href={`/${page.name.replace(/\s+/g, "-").toLowerCase()}`}
                  passHref
                >
                  <Button
                    onClick={() => handleNavClick(page.name)}
                    sx={{
                      my: 2,
                      mx: 1,
                      color: activePage === page.name ? themeColor.secondary.main : themeColor.black.dark,
                      textTransform: "uppercase",
                      fontWeight: activePage === page.name ? "bold" : "500",
                      fontFamily: "unna"
                    }}
                  >
                    {page.name}
                  </Button>
                </Link>
              ))}
            </Box>

            {/* Sign Up Button */}
            {/* <Button
            onClick={()=>router.push("/sign-up")}
              sx={{
                background: themeColor.primary.main,
                color: themeColor.white.main,
                padding: "10px 30px",
                borderRadius: 20,
                display: { xs: "none", md: "flex" },
              }}
            >
              Sign Up
            </Button> */}
          </Toolbar>
        </Container>
      </AppBar>
    </Grid>
  );
}

export default ResponsiveAppBar;
