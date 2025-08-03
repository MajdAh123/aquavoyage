"use client"
import { Box, Typography } from "@mui/material";
import Layout from "../components/Layout/layout";
import BookingProcess from "../components/Gallery/BookingProcess";
import themeColor from "../constant/color";
import SampleItineraries from "../components/Gallery/sample";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";;
import { useEffect, } from "react";
import BoatCardSection from "../components/Home/BoatCardSection";
const AnimatedSection = ({ children, delay = 0 }) => {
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
export default function Gallery() {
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
          backgroundImage: 'url("/static/images/gallery.png")', // Replace with your image URL
          backgroundSize: "cover", // Ensures the image covers the area
          backgroundPosition: "center", // Centers the image
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          objectFit: "cover"
        }}
      />
      </motion.div>
      
      {/* <Grid padding={"80px 20px"} sx={{backgroundColor:themeColor.white.main}}>
        
        <Grid container justifyContent={"center"} spacing={10}>
          {[1, 2, 3,4,5,6].map((e) => (
            <BoatCard key={e} index={e} />
          ))}
        </Grid>
      </Grid> */}

<Box sx={{ background: themeColor.white.main, padding: { xs: 5, md: 10 } }}>
        <AnimatedSection>
        <Typography color="#020713" mb={5} variant="h4" textAlign={"center"}>Available Yachts</Typography>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <BoatCardSection boatData={[1, 2, 3,4,5,6]}/>
        </AnimatedSection>
</Box>

      <AnimatedSection>
      <motion.div variants={fadeIn}>
      <BookingProcess />
      </motion.div>
      </AnimatedSection>
      <AnimatedSection>
      <motion.div variants={fadeIn}>
       <SampleItineraries />
       </motion.div>
       </AnimatedSection>
      </Layout>
    );
  }
  