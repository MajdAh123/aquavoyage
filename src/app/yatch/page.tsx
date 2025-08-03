"use client";
import React, { useEffect, useState, useRef, Suspense } from "react";
import { Typography, Box, Button, Grid } from "@mui/material";
import Layout from "../components/Layout/layout";
import themeColor from "../constant/color";
import SentimentSatisfiedOutlinedIcon from "@mui/icons-material/SentimentSatisfiedOutlined";
import FmdGoodIcon from "@mui/icons-material/FmdGood";
import CropOutlinedIcon from "@mui/icons-material/CropOutlined";
import YachtGallery from "../components/Yatchs/gallery";
import Image from "next/image";
import { motion, useAnimation } from "framer-motion";
import Aminites from "../components/YatchDetails/aminites";
import { useSearchParams } from "next/navigation";
import { yachts as yachtData } from "@/data/yachts"; 
import NotFound from "../not-found";
import { Star, StarBorder } from "@mui/icons-material";
// Utility function for visibility-based animation using IntersectionObserver
const useInViewAnimation = () => {
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  return { ref, controls };
};

const animationVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const YachtDetailsContent = () => {
 

  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const yacht = yachtData.find((y) => y.slug === slug);
  const handleWhatsAppClick = () => {
    const currentPageUrl = window.location.href; // Get current page URL
    const message = `Hi there! 👋
  
  I’m interested in booking this luxurious yacht and would love to get more details. 
  
  Could you please provide availability, pricing, and any additional amenities? Looking forward to an amazing experience! 🚤✨
  
  Here’s the yacht link: ${currentPageUrl}`;
  
    const whatsappUrl = `https://wa.me/971554615535?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };
  
  const { ref: headerRef, controls: headerControls } = useInViewAnimation();
  const { ref: descRef, controls: descControls } = useInViewAnimation();
  const { ref: pricingRef, controls: pricingControls } = useInViewAnimation();
  const { ref: featureRef, controls: featureControls } = useInViewAnimation();
if(!yacht){
  return NotFound()
}
  return (
    <Layout>
      <Box padding="20px 40px">
        <Typography
          fontSize="4vw"
          textTransform="uppercase"
          color={themeColor.secondary.main}
          fontFamily="unna"
        >
          {yacht.name}
        </Typography>
        <Box display="flex" flexDirection="row" alignItems="center">
          <FmdGoodIcon style={{ width: 35, color: themeColor.secondary.main }} />
          <Typography variant="body2" color="#333333" mr={2}>
            Rent in Dubai
          </Typography>
          <CropOutlinedIcon style={{ width: 35, color: themeColor.secondary.main }} />
          <Typography variant="body2" color="#333333" mr={2}>
            {yacht.size}” ft
          </Typography>
          <SentimentSatisfiedOutlinedIcon
            style={{ width: 35, color: themeColor.secondary.main }}
          />
          <Typography variant="body2" color="#333333">
            {yacht.max_guests} guests
          </Typography>
        </Box>
        <YachtGallery yatch={yacht} />
      </Box>

      <motion.div
        ref={headerRef}
        initial="hidden"
        animate={headerControls}
        variants={animationVariants}
      >
        <Box width={0.95} justifySelf="center" margin={"auto"} mt={2}>
          <Button
            fullWidth
            onClick={handleWhatsAppClick}
            style={{
              backgroundColor: themeColor.primary.main,
              color: "#fff",
              textTransform: "none",
              fontFamily: "unna",
              fontSize: 18,
              letterSpacing: 5,
            }}
          >
            Book this yacht
          </Button>
        </Box>
      </motion.div>

      <motion.div
        ref={descRef}
        initial="hidden"
        animate={descControls}
        variants={animationVariants}
      >
        <Grid container width={1} padding="40px 60px">
          <Grid item md={8} xs={12}>
            <Typography variant="h4" color={themeColor.secondary.light} fontFamily="unna">
              Description
            </Typography>
            <Typography mt={2} color="#333" letterSpacing={1}>
             {yacht.description}
            </Typography>
          </Grid>
          <Grid item md={4} display={{ md: "block", xs: "none" }} textAlign={"center"} justifyContent={"center"} justifyItems={"center"}>
            <Box position={"relative"} textAlign={"center"} width={250} height={250} margin={"auto"}>
              <Image loading="lazy" width={250} height={250} src={"/static/images/dubai.png"} alt="dubai" />
              <Box
                width={250}
                height={250}
                margin={"auto"}
                textAlign={"center"}
                alignContent={"center"}
                sx={{ position: "absolute", top: 0 }}
              >
                <Typography fontWeight={"bold"}>Dubai</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </motion.div>

      <motion.div
        ref={featureRef}
        initial="hidden"
        animate={featureControls}
        variants={animationVariants}
      >
        <Aminites yacht={yacht}/>
      </motion.div>

      <motion.div
        ref={pricingRef}
        initial="hidden"
        animate={pricingControls}
        variants={animationVariants}
      >
        <Box sx={{ padding: { xs: "20px 10px", md: "20px 60px" }, my: 8 }}>
          <Typography
            variant="h4"
            fontFamily="unna"
            fontWeight="bold"
            color={themeColor.secondary.dark}
            mb={2}
          >
            Rating
          </Typography>
          <Grid container alignItems="center" spacing={2}>
          <Grid item xs={9} sm={8} md={6}>
  <Box
    sx={{
      maxWidth: 500,
      backgroundColor: "#1D2D50",
      borderRadius: "16px",
      padding: "1.5rem",
      color: "#fff",
      minHeight: "150px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
    }}
  >
    <Typography variant="h4" fontFamily="unna" fontWeight="bold">
      Aqua Voyage
    </Typography>
    <Typography variant="subtitle2" color="#ccc" mt={1}>
      Rate
    </Typography>
    <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
  {[...Array(5)].map((_, index) =>
    index < yacht.rate ? (
      <Star key={index} sx={{ color: "#1FFF5B" }} />
    ) : (
      <StarBorder key={index} sx={{ color: "#FFD700" }} />
    )
  )}
  <Typography sx={{ ml: 1, color: "#fff" }}>{yacht.rate}/5</Typography>
</Box>
  </Box>
</Grid>

            <Grid item xs={3} sm={4} md={4}>
              <Box sx={{ justifyContent: "flex-start", cursor: "pointer" }}>
                <Image
                  src="/static/icons/whatsBig.svg"
                  alt="WhatsApp"
                  width={200}
                  height={200}
                  onClick={handleWhatsAppClick}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </motion.div>
    </Layout>
  );
};

const YachtDetails = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <YachtDetailsContent />
    </Suspense>
  );
};

export default YachtDetails;