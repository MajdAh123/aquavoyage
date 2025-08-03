"use client";
import { useState, useEffect, useRef, ReactNode } from "react";
import { Box, Button, Grid, Typography } from "@mui/material";
import ResponsiveBanner from "../components/banner";
import Layout from "../components/Layout/layout";
import themeColor from "../constant/color";
import SearchForm from "../components/Home/SearchForm";
import ServicesSection from "../components/Home/serviceSection";
import { ChooseUs } from "../components/Home/chooseUs";
import ClientCarousel from "../components/Home/ClientCarousel";
import FloatingActionButton from "../components/Home/FloatActionButton";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import BoatCardSection from "../components/Home/BoatCardSection";
import { useRouter } from "next/navigation";
interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
}
// Reusable component for scroll-triggered animations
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

export default function Home() {
  const [isBannerVisible, setIsBannerVisible] = useState(true);
const bannerRef = useRef(null);
const route = useRouter();

useEffect(() => {
  // Check if the device is mobile (width <= 768px)
  const isMobile = window.innerWidth < 900;

  // If mobile, don't change isBannerVisible
  if (isMobile){
    setIsBannerVisible(false);
    return;
  } 

  const observer = new IntersectionObserver(
    ([entry]) => {
      setIsBannerVisible(entry.isIntersecting);
    },
    { threshold: 0.5 }
  );

  if (bannerRef.current) {
    observer.observe(bannerRef.current);
  }

  return () => {
    if (bannerRef.current) {
      observer.unobserve(bannerRef.current);
    }
  };
}, []);
  return (
    <Layout>
      {/* Banner Section */}
      <div ref={bannerRef}>
        <ResponsiveBanner>
          <Grid
            container
            flexDirection={"row"}
            position={"absolute"}
            width={1}
            justifyContent={"space-between"}
            alignItems={"center"}
            paddingX={2}
          >
            {/* Left Section Animation */}
            <Grid
              item
              flexDirection={"column"}
              maxWidth={"550px"}
              sx={{
                width: { xs: "80%", md: "45%" },
                padding: "20px",
                borderRadius: "10px",
              }}
              component={motion.div}
              initial={{ x: "-100vw" }}
              animate={{ x: 0 }}
              transition={{ duration: 1 }}
            >
              <motion.div initial="hidden" animate="visible">
                <Typography
                  fontFamily={"Unna"}
                  sx={{
                    fontSize: { xs: "14px", md: "clamp(18px, 6vw, 20px)" },
                    color: themeColor.white.main,
                  }}
                >
                  Yacht Club & Boat Rental
                </Typography>
                <Typography
                  fontFamily={"Unna"}
                  sx={{
                    fontSize: { xs: "35px", md: "clamp(50px, 6vw, 80px)" },
                    color: themeColor.white.main,
                    marginTop: "10px",
                  }}
                >
                  Discover the Freedom of the Open Sea
                </Typography>
                <Typography
                  fontFamily={"Unna"}
                  sx={{ fontSize: { xs: 8, md: 16 } }}
                  pr={5}
                  color={themeColor.white.main}
                  marginTop={"10px"}
                >
                  Embark on a journey of luxury and adventure with our exquisite yachts! Get ready to immerse yourself in an unforgettable sea experience.
                </Typography>
                <Button
                onClick={()=>{route.push("/yachts")}}
                  sx={{
                    background: themeColor.primary.main,
                    padding: "12px 50px",
                    mt: 2,
                    borderRadius: 20,
                    fontFamily: "Unna",
                    fontSize: "11px",
                    color: themeColor.white.main,
                  }}
                >
                  Discover More
                </Button>
              </motion.div>
            </Grid>

            {/* Right Section Animation */}
            <Grid
              item
              maxWidth={"550px"}
              sx={{
                width: { xs: "80%", md: "45%" },
                borderRadius: "10px",
                display: { xs: "none", md: "block" },
              }}
              component={motion.div}
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ duration: 1 }}
            >
              <SearchForm />
            </Grid>
          </Grid>
        </ResponsiveBanner>
      </div>

      {/* Main Content */}
      <Box sx={{ background: themeColor.white.main, padding: { xs: 5, md: 10 } }}>
        <AnimatedSection>
          <Grid display={"flex"} justifyContent={"space-between"} mb={10}>
            <Typography fontFamily={"Unna"} color={themeColor.black.main} fontSize={25}>
              Featured Yacht
            </Typography>
            <Button
            onClick={()=>{route.push("/yachts")}}
              sx={{
                background: themeColor.primary.main,
                color: themeColor.white.main,
                padding: "10px 20px",
                borderRadius: 20,
                fontFamily: "Unna",
                fontSize: 12,
                textTransform: "none",
              }}
            >
              See All
            </Button>
          </Grid>
        </AnimatedSection>
 
        <AnimatedSection delay={0.2}>
          <BoatCardSection boatData={[1, 2, 3]}/>
        </AnimatedSection>


      </Box>

      {/* Additional Sections */}
      <AnimatedSection>
        <ServicesSection />
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <ChooseUs />
      </AnimatedSection>

      <AnimatedSection delay={0.4}>
        <ClientCarousel />
      </AnimatedSection>

      {/* Floating Action Button */}
      {isBannerVisible === false && <FloatingActionButton />}
    </Layout>
  );
}
