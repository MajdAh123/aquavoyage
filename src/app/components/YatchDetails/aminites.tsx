"use client";
import React, { useEffect } from "react";
import { Typography, Box, Grid, Divider } from "@mui/material";
import { motion, useAnimation } from "framer-motion";
import themeColor from "@/app/constant/color";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { YachtModel } from "@/models/yacht.model";

// Props interface
interface AmenitiesProps {
  yacht: YachtModel;
}

const Amenities: React.FC<AmenitiesProps> = ({ yacht }) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  // Ensure yacht data is available
  if (!yacht) {
    return <Typography>Loading amenities...</Typography>;
  }

  // Yacht feature sections
  const yachtFeatures = [
    { category: "Features & Amenities", items: yacht.features_yacht, icon: "yatch.svg" },
    { category: "Recreation & Extras", items: yacht.recreation_yacht, icon: "yatch.svg" },
    { category: "Nearby Attractions", items: yacht.attractions_yacht, icon: "navigation.svg" },
  ];

  return (
    <Box sx={{ margin: "0 auto", padding: "0px 60px" }} ref={ref}>
      {yachtFeatures.map((section, index) => (
        section.items.length > 0 && (
          <Box key={index} mb={8}>
            <Typography
              variant="h4"
              mt={12}
              fontWeight="bold"
              fontFamily={"unna"}
              color={themeColor.secondary.main}
              mb={2}
            >
              {section.category}
            </Typography>
            <Divider sx={{ my: 4 }} />

            {/* Animated Feature Grid */}
            <Grid container spacing={3} component={motion.div} variants={containerVariants} initial="hidden" animate={controls}>
              {section.items.map((item, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <motion.div variants={itemVariants}>
                    <Box display="flex" alignItems="center">
                      <Image
                        src={`/static/icons/${section.icon}`}
                        alt={item}
                        width={30}
                        height={30}
                        loading="lazy"
                        style={{ marginRight: "1rem" }}
                      />
                      <Typography variant="body1" color="text.primary" fontWeight="medium">
                        {item}
                      </Typography>
                    </Box>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        )
      ))}
    </Box>
  );
};

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default Amenities;
