import themeColor from '@/app/constant/color';
import { Box, Button, Grid, Typography } from '@mui/material';
import React, { useEffect } from 'react';
import Image from "next/image";
import StatsSection from '../UI/AnimatedCounter';
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useRouter } from 'next/navigation';


export const ChooseUs = () => {
    const controls = useAnimation();
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });
 const route = useRouter();
    useEffect(() => {
        if (inView) {
            // Start animation after 1 second
            const timer = setTimeout(() => {
                controls.start("visible");
            }, 500); // 1-second delay

            return () => clearTimeout(timer); // Clear timeout if component unmounts
        }
    }, [controls, inView]);
    // Motion variants
    const yachtVariants = {
        hidden: { opacity: 0, y: -100 },
        visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: "easeOut" } },
    };

    // const teamVariants = {
    //     hidden: { opacity: 0, x: -10 ,  },
    //     visible: { opacity: 1, x: 200  , transition: { duration: 1, ease: "easeOut", delay: 0.5 } },
    // };

    return (
        <Box sx={{ background: themeColor.white.main, padding: { xs: "20px", md: "20px 80px" } }} ref={ref}>
            <Grid container sx={{ height: "auto" }}>
                <Grid item xs={12} md={6} pl={5} my={{ xs: 10 }}>
                    <Typography sx={{ color: themeColor.secondary.main, fontWeight: 400, textTransform: "uppercase", fontSize: { xs: "13px", md: "16px" } }}>Why Choose Us</Typography>
                    <Typography sx={{ color: themeColor.black.main, fontWeight: 400, fontSize: { xs: "30px", md: "48px" }, mt: 2 }}>Top Reasons to Choose Aqua Voyage</Typography>
                    <Typography sx={{ color: themeColor.greyColor, fontSize: { xs: "12px", md: "16px" }, pr: 10, mt: { xs: 2, md: 5 } }}>Discover the Perfect Combination of Opulent Yachts and Skilled Professionals at Aqua Voyage for an Unforgettable Experience</Typography>
                    <Grid display={"flex"} flexDirection={{ xs: "column", md: "row", sm: "row" }} justifyContent={"space-between"}>
                        <Grid my={4}>
                            <Box sx={{ width: "40px", height: "40px", borderRadius: "8px", background: themeColor.secondary.main, alignContent: "center", textAlign: "center", fontFamily: "Unna" }}>
                                01
                            </Box>
                            <Typography sx={{ color: themeColor.black.main, fontWeight: 400, fontSize: "20px", mt: 1 }}>Luxurious Fleet</Typography>
                            <Box width={240}>
                                <Typography sx={{ color: themeColor.greyColor, fontWeight: 400, fontSize: "14px", mt: 1 }}>Discover our exceptional fleet of luxury yachts, designed for ultimate comfort and style.</Typography>
                            </Box>
                        </Grid>
                        <Grid my={4}>
                            <Box sx={{ width: "40px", height: "40px", borderRadius: "8px", background: themeColor.secondary.main, alignContent: "center", textAlign: "center", fontFamily: "Unna" }}>
                                02
                            </Box>
                            <Typography sx={{ color: themeColor.black.main, fontWeight: 400, fontSize: "20px", mt: 1 }}>Experienced Team</Typography>
                            <Box width={240}>
                                <Typography sx={{ color: themeColor.greyColor, fontWeight: 400, fontSize: "14px", mt: 1 }}>Our team of seasoned professionals is dedicated to providing an unforgettable experience.</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Box width={"90%"} height={180} maxWidth={450} sx={{ background: "#000B27", borderRadius: 5, alignContent: "center", justifyItems: "center", mx: "auto",textAlign:"center" }}>
                        <Typography sx={{ fontSize: { xs: "14px", md: "20px" }, textAlign: "center" }}>Embark on Your Dream<br /> Voyage Today!</Typography>
                        <Button
                        onClick={()=>{route.push("/yachts")}}
                        sx={{ mx:"auto", background: themeColor.primary.main, color: themeColor.white.main, fontSize: { xs: "10px", md: "14px" }, padding: { xs: "10px 40px", md: "10px 100px" }, borderRadius: 5, mt: 4 }}>Book Now!</Button>
                    </Box>
                </Grid>

                {/* Image Section with Motion Animations */}
                <Grid item xs={12} md={6} mb={0} sx={{  display: "flex", textAlign:"center", flexDirection: "column", justifyContent: "space-between" }}>
                    <Box sx={{ position: "relative",  maxWidth:"xl", width: "100%", justifyItems: "center", mb: 10 ,}}>
                        <motion.div variants={yachtVariants} initial="hidden" animate={controls}>
                            <Box
                                sx={{
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    maxWidth: "500px",
                                    aspectRatio: "1/1",
                                    mx:"auto",
                                    // backgroundColor:"blue"
                                }}
                            >
                                <Image
                                    src="/static/images/boat.png"
                                    alt="Yacht"
                                    width={500}
                                    height={350}
                                    objectFit="cover"
                                    loading="lazy"
                                />
                            </Box>
                        </motion.div>
                        <Box
                            //   display={{xs:"none",md:"block" ,sm:"block"}}
                                sx={{
                                    // position: "relative",
                                    position:"absolute",
                                    zIndex:10,
                                    // bottom:1,
                                    right:1,
                                    // top:10,
                                    // bottom: { xs: "-30px", md: "0px" },
                                    // left:"100vw - 400",
                                    // right: { xs: "+40px", md: "-200px",sm:"-150px" },
                                    // mr:{md:5,xs:0},
                                    mt:{md:-10,xs:-20},
                                    // mt:50,
                                    // mt:"30vw",
                                    // alignSelf:"flex-start",
                                    // textAlign:"end",
                                    borderRadius: "12px",
                                    // overflow: "hidden",
                                    width: { xs: "180px", md: "250px" },
                                    height: { xs: "120px", md: "180px" },
                                    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
                                    // backgroundColor: "green",
                                }}
                            >
                                <Image
                                    src="/static/images/team.png"
                                    alt="Crew"
                                    layout="fill"
                                    objectFit="cover"
                                    loading="lazy"
                                />
                            </Box>
                    </Box>
                    {/* <motion.div  variants={teamVariants} initial="hidden" animate={controls}> */}
                           
                        {/* </motion.div> */}
                    <StatsSection />
                </Grid>
            </Grid>
        </Box>
    );
}
