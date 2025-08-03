"use client"
import { Box, Button, Divider, Grid, ImageList, ImageListItem, Typography } from "@mui/material";
import Layout from "../components/Layout/layout";
import themeColor from "../constant/color";
import Image from 'next/image';
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";;
import { ReactNode, useEffect, } from "react";
import { useRouter } from "next/navigation";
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
const AboutUs = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };
 const route = useRouter();

  const logos = [
    { id: 1, src: '/static/images/Logos/Logo1.png', alt: 'Ultra Prestigious' },
    { id: 2, src: '/static/images/Logos/Logo2.png', alt: 'QC Power XR2 Module' },
    { id: 3, src: '/static/images/Logos/Logo3.png', alt: 'Award Winner' },
    { id: 4, src: '/static/images/Logos/Logo4.png', alt: 'Logo Ipsum' },
    { id: 5, src: '/static/images/Logos/Logo5.png', alt: 'International Media Standard' },
  ];
  const images = [
    { id: 1, src: '/static/images/Image_about_us_1.png', alt: 'Group on boat' },
    { id: 2, src: '/static/images/Image_about_us_2.png', alt: 'Dining on boat' },
    { id: 3, src: '/static/images/Image_about_us_3.png', alt: 'Coastal town with boats' },
    { id: 4, src: '/static/images/Image_about_us_4.png', alt: 'People on the beach' },
  ];
  const features = [
    {
      id: 1,
      title: 'Passion for the Sea',
      description:
        'Aqua Voyage was born from a deep love for sailing. Our mission is to create exceptional experiences on the water, where luxury meets the natural beauty of the ocean.',
      icon: '/static/icons/icon1.svg',
    },
    {
      id: 2,
      title: 'Commitment to Sustainability',
      description:
        'We prioritize the protection of marine environments. Through eco-friendly practices, we aim to preserve the oceans for future generations and promote environmental awareness among our guests.',
      icon: '/static/icons/icon2.svg',
    },
    {
      id: 3,
      title: 'Creating Unforgettable Memories',
      description:
        'Each journey with Aqua Voyage is crafted to build lasting memories. Whether it’s a peaceful day at sea or an adventurous outing, we strive to enhance connections and create unforgettable moments for you and your loved ones.',
      icon: '/static/icons/icon3.svg',
    },
  ];
  const trusted = [
    { id: 1, src: '/static/images/Logos/trust_logo1.png', alt: 'go' },
    { id: 2, src: '/static/images/Logos/trust_logo2.png', alt: 'go' },
    { id: 3, src: '/static/images/Logos/trust_logo3.png', alt: 'go' },
    { id: 4, src: '/static/images/Logos/trust_logo4.png', alt: 'go' },
    { id: 5, src: '/static/images/Logos/trust_logo5.png', alt: 'go' },
  ];
  return (
    <Layout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}>
        <Box
          sx={{
            position: "relative",
            // height:"800px",
            // mt:10,
            height: { xs: "500px", md: "600px" }, // Responsive height
            backgroundImage: 'url("/static/images/about_us_header.png")', // Replace with your image URL
            backgroundSize: "cover", // Ensures the image covers the area
            backgroundPosition: "center", // Centers the image
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            objectFit: "cover"
          }}
        >
        </Box>
      </motion.div>
      {/* <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}> */}
      <AnimatedSection>
        <Grid container height={"auto"} py={"40px"}>
          <Grid item xs={12} md={6} sx={{}} padding={"20px 40px"} justifyItems={"center"} alignContent={"center"}>
            <motion.div variants={fadeIn}>
              <Box sx={{ width: "75%" }}>
                <Typography variant="h3" style={{ textTransform: "uppercase", color: themeColor.secondary.main }} sx={{}}>About us</Typography>
                <Typography mt={2} style={{ color: themeColor.black.main }}>Aqua Voyage: Your Trusted Sailing Partner</Typography>
                <Typography mt={2} style={{ color: "#333333" }}>Welcome to Aqua Voyage, where your maritime dreams come to life! We are a premier yacht charter company dedicated to providing unparalleled experiences on the water. Founded by a team of passionate sailing enthusiasts, Aqua Voyage combines luxury, adventure, and exceptional service to create unforgettable moments for our clients.</Typography>
              </Box>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={6} sx={{}}>
            <Box sx={{ padding: 4 }}>
              <motion.div variants={fadeIn}>
                <Grid container spacing={8} justifyContent="center" alignItems={"center"}>
                  {logos.map((logo) => (
                    <Grid item key={logo.id}>
                      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Image src={logo.src} alt={logo.alt} width={130} height={130} loading="lazy"/>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
              <Divider sx={{ mt: 5, width: "80%", justifySelf: "center" }} />
            </Box>
          </Grid>
        </Grid>
      </AnimatedSection>
      <AnimatedSection>
        <Box
          sx={{
            position: "relative",
            // height:"800px",
            // mt:10,
            height: { xs: "500px", md: "600px" }, // Responsive height
            backgroundImage: 'url("/static/images/about-us-banner.png")', // Replace with your image URL
            backgroundSize: "cover", // Ensures the image covers the area
            backgroundPosition: "center", // Centers the image
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            objectFit: "cover"
          }}
        >
          <motion.div variants={fadeIn}>
            <Box maxWidth={{ md: "700px", xs: "100%" }} justifyItems={"center"} textAlign={"center"} justifyContent={"center"}>
              <Typography variant="h3" sx={{
                fontSize: {
                  xs: '2.0rem', // h5 equivalent
                  md: '3.0rem',  // h3 equivalent
                },
              }} style={{ fontFamily: "unna", textAlign: "center", }}>Experience Freedom on the Water. Rent a Boat Today!</Typography>
              <Typography mt={4} sx={{
                fontSize: {
                  xs: '1.rem', // h5 equivalent
                  md: '1.25rem',  // h3 equivalent

                },
                fontWeight: "200",
                textAlign: "center", color: "#F7F7F7"
              }} >Imagine gliding across the sparkling waters, the sun warming your skin, and the gentle breeze carrying your worries away. At Aqua Voyage, we invite you to experience the unparalleled freedom that comes with renting a boat.</Typography>
              <Button
              onClick={()=>{route.push("/contact-us")}}
              sx={{ background: themeColor.primary.main, color: themeColor.white.main, borderRadius: 25, padding: "15px 35px", mt: 4 }}>Contact us</Button>
            </Box>
          </motion.div>
        </Box>
      </AnimatedSection>
      <AnimatedSection>
        
        <Grid p={"10px 20px"} sx={{ background: themeColor.white.dark }}>
        <motion.div variants={fadeIn}>
          <Box pt={10} justifyItems={"center"}>
            <Typography style={{ fontFamily: "unna", color: themeColor.secondary.main }}>Our Story</Typography>
            <Typography mt={1} style={{ color: themeColor.secondary.main, fontSize: 45, textAlign: "center", fontFamily: "unna" }}>Charting Our Course to <br /> Excellence</Typography>
          </Box>
          <Grid container height={"auto"} mt={5}>
            <Grid item xs={12} md={6} sx={{}}>
              <ImageList
                variant="masonry"
                cols={2} // Number of columns
                gap={16} // Gap between images
                sx={{ padding: 4 }}
              >
                {images.map((image) => (
                  <ImageListItem key={image.id}>
                    <Box
                      sx={{
                        overflow: 'hidden',
                        borderRadius: '16px',
                        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                      }}
                    >
                      <Image loading="lazy"
                        src={image.src}
                        alt={image.alt}
                        layout="responsive"
                        width={500}
                        height={500}
                        objectFit="cover"
                      />
                    </Box>
                  </ImageListItem>
                ))}
              </ImageList>
            </Grid>
            <Grid item xs={12} md={6} sx={{}} padding={4} >

              <Typography
                variant="body1"
                sx={{ textAlign: 'flex-start', color: 'text.secondary', marginBottom: 8, }}
              >
                At Aqua Voyage, we believe that every journey should be a masterpiece of elegance and adventure. With a deep passion for the sea, a commitment to sustainability, and a dedication to creating unforgettable experiences, we chart a course toward excellence in luxury yachting.
              </Typography>

              <Grid >
                {features.map((feature) => (
                  <Grid key={feature.id} display={"flex"} alignItems={"flex-start"} mb={8}>
                    {/* <Box sx={{ textAlign: 'center', padding: 2 }}> */}
                    {/* <Box sx={{ }}> */}
                    <Image loading="lazy"
                      src={feature.icon}
                      alt={feature.title}
                      width={60}
                      height={60}
                      
                    />
                    {/* </Box> */}
                    <Grid px={5}>
                      <Typography variant="h6" sx={{ marginBottom: 1, color: themeColor.secondary.main }}>
                        {feature.title}
                      </Typography>
                      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                        {feature.description}
                      </Typography>
                    </Grid>
                    {/* </Box> */}
                  </Grid>
                ))}
              </Grid>

            </Grid>
          </Grid>
</motion.div>
        </Grid>
      </AnimatedSection>
      <AnimatedSection>
      <motion.div variants={fadeIn}>
      <Grid container height={"auto"} width={1} alignItems={"center"}  >
      <Grid 
  item 
  xs={12} 
  md={6} 
  padding={"40px 20px"} 
  sx={{ 
    mt: { xs: "20px", md: "60px" },
    display: "flex", // Ensure it's a flex container
    justifyContent: { md: "flex-end", xs: "center" }, // Align content properly
    textAlign: "end",
  }}
>
  <Image 
    loading="lazy" 
    src={"/static/images/vision.png"} 
    height={600} 
    width={450} 
    alt={"vision"}  
  />
</Grid>

        <Grid item xs={12} md={6} padding={"40px 80px 40px 20px"} sx={{ mt: { xs: "20px", md: "60px" }, }}>
          <Typography variant="h5" fontFamily={"unna"} style={{ color: themeColor.secondary.main, textTransform: "uppercase" }}>Our Vision</Typography>
          <Typography variant="h2" mt={3} style={{ color: themeColor.black.main, fontWeight: 500 }}>Our Vision: Navigating Tomorrow&apos;s Waters</Typography>
          <Typography fontSize={16} ml={1} mt={2} style={{ color: "#9499A6" }}>Embark on a journey where luxury meets the open sea. At Aqua Voyage, we craft unforgettable experiences that blend elegance, adventure, and impeccable service, ensuring every voyage is as extraordinary as the destination itself.</Typography>

          <Grid display={"flex"} mt={3}>
            <Box sx={{
              height: 60,
              width: 60,
              background: themeColor.secondary.main,
              borderRadius: 2,
              flexShrink: 0,
              display: 'flex', // Add this to properly center content
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Image loading="lazy" src={"/static/icons/vision_icon1.svg"} height={20} width={20} alt="Vision Icon"  />
            </Box>
            <Box px={"30px"}>
              <Typography variant="h5" style={{ color: themeColor.black.main, fontFamily: "unna" }}>Our Vision</Typography>
              <Typography mt={1} style={{ color: "#9499A6", fontSize: 14 }}>Aqua Voyage, our vision is to be the leading yacht charter company globally, renowned for our commitment to excellence, unparalleled service, and unforgettable experiences. We aspire to redefine luxury yachting by offering unique adventures that connect our guests with the beauty of the ocean and the joy of exploration.</Typography>
            </Box>
          </Grid>
          <Grid display={"flex"} mt={3}>
            <Box sx={{
              height: 60,
              width: 60,
              background: themeColor.secondary.main,
              borderRadius: 2,
              flexShrink: 0,
              display: 'flex', // Add this to properly center content
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Image loading="lazy" src={"/static/icons/vision_icon2.svg"} height={20} width={20} alt="Vision Icon"  />
            </Box>
            <Box px={"30px"}>
              <Typography variant="h5" style={{ color: themeColor.black.main, fontFamily: "unna" }}>Our Mission</Typography>
              <Typography mt={1} style={{ color: "#9499A6", fontSize: 14 }}>At Aqua Voyage, our mission is to deliver extraordinary yachting experiences that exceed expectations. Whether you&apos;re seeking a relaxing getaway, an adventurous excursion, or a unique venue for a special event, we are committed to ensuring every detail is flawlessly executed.</Typography>
            </Box>
          </Grid>
        </Grid>
      </Grid>
      </motion.div>
      </AnimatedSection>
      <AnimatedSection>
      <motion.div variants={fadeIn}>
      <Grid
        height={"auto"}
        sx={{ background: "#3A4463" }}
        padding={"40px 20px"}
        width={1}
        justifyItems={"center"}
        alignContent={"center"}
      >
        <Typography
          style={{
            fontFamily: "unna",
            color: "#FDFDFD",
            fontSize: 18,
            textAlign: "center",
            letterSpacing: 2,
          }}
        >
          Our Trusted <br />
          Collaborators
        </Typography>
        <Grid
          container
          spacing={2}
          mt={3}
          justifyContent="center"
        >
          {trusted.map((e) => (
            <Grid
              item
              key={e.id}
              xs={6}
              sm={4}
              md={2} // Adjust the grid size for medium and large screens
              display="flex"
              justifyContent="center"
            >
              <Box mx={2}>
                <Image loading="lazy" src={e.src} alt={e.alt} width={120} height={70} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Grid>
      </motion.div>
      </AnimatedSection>

    </Layout>
  );
};

export default AboutUs;
