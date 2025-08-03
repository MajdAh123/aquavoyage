"use client"
import { Box, Grid, Typography, Link } from "@mui/material";
import Layout from "../components/Layout/layout";
import themeColor from "../constant/color";
import Image from "next/image";
import ContactForm from "../components/Contact/ContactForm";
import VisitOurOffice from "../components/Contact/VisitOurOffice";
import MapWidget from "../components/Contact/map";

// import MapWithMarker from "../components/Contact/map";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";;
import { ReactNode, useEffect, } from "react";
import { yachts } from "@/data/yachts";
interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
}
const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2, // Trigger when 20% of the section is visible
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay,
      },
    },
  };

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={sectionVariants}>
      {children}
    </motion.div>
  );
};
export default function ContactUs() {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };
  return (
    <Layout
    // className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]"
    >
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>

        <Box
          sx={{
            position: "relative",
            // height:"800px",
            // mt:10,
            height: { xs: "500px", md: "450px" }, // Responsive height
            backgroundImage: 'url("/static/images/contact-us-banner.png")', // Replace with your image URL
            backgroundSize: "cover", // Ensures the image covers the area
            backgroundPosition: "center", // Centers the image
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            objectFit: "cover"
          }}
        />
      </motion.div>
      <AnimatedSection>
            <motion.div variants={fadeIn}>
      <Grid container sx={{ backgroundColor: themeColor.white.main }} height={"auto"} width={1} padding={{ md: "80px 40px", xs: "50px 10px" }}>

        <Grid item xs={12} md={6} sx={{}} justifyItems={"center"}>
          <Box maxWidth={500} sx={{}}>
            <Typography variant="h3" color={themeColor.secondary.light}>Get in Touch with Our Team</Typography>
            <Typography mt={3} color="#333333">We’re here to help! Whether you have questions, need assistance with your booking, or simply want to learn more about our services, our dedicated team is just a message away. Reach out to us anytime, and we’ll make sure to respond promptly.</Typography>

            <Grid display={"flex"} mt={6} flexDirection={"row"} spacing={4} justifyContent="start" >
              {/* Phone Section */}
              <Grid flex={1} xs={12} md={6} >
                <Typography mb={3} fontSize={16} fontFamily={"unna"} color="#020713">
                  PHONE
                </Typography>
                <Typography sx={{ mb: 2 }}>
                  <Link href="tel:+971 55 461 5535" underline="none" color={themeColor.secondary.light} sx={{ display: "flex", alignItems: "flex-start", fontSize: { md: 14, xs: 10 } }}>
                    <Image src={"/static/icons/phone.svg"} loading="lazy" style={{ verticalAlign: 'bottom', marginRight: 2 }} height={20} width={20} alt="ph" />
                    {/* <PhoneIcon sx={{ verticalAlign: 'bottom', marginRight: '5px' ,color:themeColor.secondary.light}} /> */}
                    +971 55 461 5535
                  </Link>
                </Typography>
                {/* <Typography >
                  <Link href="tel:1-854-440-6416x862" underline="none" color={themeColor.secondary.light} sx={{ display: "flex", alignItems: "flex-start", fontSize: { md: 14, xs: 10 } }}>
                 <Image loading="lazy" src={"/static/icons/phone.svg"} style={{ verticalAlign: 'bottom', marginRight: 2 }} height={20} width={20} alt="ph" />
                    1-854-440-6416 x862
                  </Link>
                </Typography> */}
              </Grid>

              {/* Email Section */}
              <Grid flex={1} xs={12} md={6} >
                <Typography mb={3} fontSize={16} fontFamily={"unna"} color="#020713">
                  EMAIL
                </Typography>
                <Typography sx={{ mb: 2 }} >
                  <Link
                    href="mailto:support@aquavoyage-uae.com"
                    underline="none"
                    color={themeColor.secondary.light}
                    sx={{ display: "flex", alignItems: "flex-start", fontSize: { md: 14, xs: 10 } }}
                  >
                    {/* <EmailIcon sx={{ verticalAlign: 'middle', marginRight: '5px',color:themeColor.secondary.light }} /> */}
                    <Image loading="lazy" src={"/static/icons/mail.svg"} style={{ verticalAlign: 'bottom', marginRight: 4 }} height={20} width={20} alt="ph" />
                    support@aquavoyage-uae.com
                  </Link>
                </Typography>
                {/* <Typography>
                  <Link
                    href="mailto:office@Aqua Voyage.com"
                    underline="none"
                    color={themeColor.secondary.light}
                    sx={{ display: "flex", alignItems: "flex-start", fontSize: { md: 14, xs: 10 } }}
                  >
                    <Image loading="lazy" src={"/static/icons/mail.svg"} style={{ verticalAlign: 'bottom', marginRight: 4 }} height={20} width={20} alt="ph" />

                    office@Aqua Voyage.com
                  </Link>
                </Typography> */}
              </Grid>
            </Grid>

          </Box>
        </Grid>
        <Grid item xs={12} md={6} sx={{}} ><ContactForm /></Grid>
      </Grid>
      </motion.div>
      </AnimatedSection>
      <AnimatedSection>
            <motion.div variants={fadeIn}>
      <VisitOurOffice />
      </motion.div>
      </AnimatedSection>
      {/* <MapWithMarker /> */}
      <AnimatedSection>
            <motion.div variants={fadeIn}>
      <MapWidget hi={"400px"} yatchs={yachts}/>
      </motion.div>
      </AnimatedSection>
    </Layout>
  );
}
