// "use client"
import themeColor from "@/app/constant/color";
import { Box, Grid, Typography, Button, Divider } from "@mui/material";
import Image from "next/image";
import CropOutlinedIcon from '@mui/icons-material/CropOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SentimentSatisfiedAltOutlinedIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
// import { useRouter } from "next/router";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { YachtModel } from "@/models/yacht.model";
interface yacht {
    yatch: YachtModel
}

const YatchCard: React.FC<yacht > = ({ yatch }) => {
    const route = useRouter();

    return (
        <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: yatch.id * 0.3, duration: 0.6, ease: "easeOut" }}
        style={{
         
        }}
      >
        <Grid item display={"flex"} justifyContent={"center"} margin={{ md: "0px 0px 35px 0px", xs: "50px" }}>
            <Grid container
                sx={{
                    maxWidth: 850,
                    // height:500,
                    background: "#FAF9F9",
                    borderRadius: "16px",
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                    overflow: "hidden",
                    // border: "1px solid #C8D7FF",
                    padding: "20px",
                    transition: "transform 0.5s ease, box-shadow 0.5s ease",
                    transformStyle: "preserve-3d",
                    "&:hover": {
                        transform: "scale(1.05) rotateX(4deg) rotateY(-4deg)",
                        boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.2)",
                    },
                }}
            >
                <Grid item md={4} xs={12} py={5} >
                    <Box
                        sx={{
                            position: "relative",
                            height: "250px",
                            // width: "300px",
                            overflow: "hidden",
                            borderRadius: "25px",
                            "& img": {
                                transition: "transform 0.5s ease",
                            },
                            "&:hover img": {
                                transform: "scale(1.1)",
                            },
                        }}
                    >
                        <Image
                            src={`/static/images/yatchs/${yatch.images[0]}`} // Replace with your image URL
                            alt="Boat"
                            layout="fill"
                            objectFit="cover"
                            loading="lazy"
                        />
                        <Box position={"absolute"} right={10} top={10} width={30} height={30} textAlign={"center"} alignItems={"center"} alignContent={"center"} sx={{ backgroundColor: "#fff", borderRadius: "25px" }}>
                            <FavoriteBorderOutlinedIcon style={{ width: 20 }} sx={{ justifySelf: "center", color: "#000" }} /></Box>

                        <Box position={"absolute"} bottom={10} left={5} maxWidth={150} sx={{ backgroundColor: "#fff", padding: "5px 20px", borderRadius: "40px", color: themeColor.primary.main, fontSize: 12 }}>Dubai </Box>
                    </Box>

                </Grid>
                <Grid item md={8} xs={12} >

                    <Box width={1} justifyItems={"flex-end"} color={themeColor.primary.light}> <Box>
                    <Box height={28}></Box>
                    {/* <Typography textAlign="center" fontSize={18} fontWeight="bold">
                    {yatch.price_per_day.toLocaleString()}<span style={{fontSize:10}}>AED</span>
</Typography> */}

                        {/* <Typography fontSize={12} textAlign={"center"} color="textDisabled">per day</Typography> */}
                    </Box>
                        <Box px={3} width={1} justifyContent={"flex-start"}>
                            <Typography color={themeColor.secondary.main} fontSize={22} fontFamily={"unna"}>{yatch.name}</Typography>
                            {/* <renderStars rating={5}/> */}
                            {/* {renderStars(2)} */}
                            <Box display={"flex"} mt={.5}>
                                <Typography fontFamily={"unna"} color="textDisabled">{yatch.rate}/5</Typography>⭐
                            </Box>
                            <Typography color="#000" mt={.5}>{yatch.shore_desc}</Typography>

                            <Box width={{md:0.7,xs:1}} mt={5}>
                                <Divider sx={{ my: "12px", background: "#C8D7FF" }} />
                                <Grid container spacing={{ xs: 1, md: 3 }} sx={{ color: "#757575" }} justifyContent={"center"}>
                                    <Grid item display={"flex"} alignContent={"center"} alignItems={"center"}>
                                        <CropOutlinedIcon style={{ width: 15, color: themeColor.secondary.main }} sx={{ mr: 1 }} />
                                        <Typography variant="body2">{yatch.size}{`"`} ft</Typography>
                                    </Grid>
                                    <Grid item display={"flex"} alignContent={"center"} alignItems={"center"}>
                                        <PeopleAltOutlinedIcon style={{ width: 15, color: themeColor.secondary.main }} sx={{ mr: 1 }} />
                                        <Typography variant="body2">{yatch.max_guests} Guests</Typography>
                                    </Grid>
                                    <Grid item display={"flex"} alignContent={"center"} alignItems={"center"}>
                                        <SentimentSatisfiedAltOutlinedIcon style={{ width: 15, color: themeColor.secondary.main }} sx={{ mr: 1 }} />
                                        <Typography variant="body2">{yatch.crew} Crew</Typography>
                                    </Grid>
                                </Grid>
                                <Divider sx={{ my: "12px", background: "#C8D7FF" }} />
                            </Box>
                        </Box>
                    </Box>
                    <Box width={1} justifyContent={"flex-end"} textAlign={"right"}>
                        <Button
                            onClick={() => { route.push(`/yatch?slug=${encodeURIComponent(yatch.slug)}`); }}
                            sx={{
                                // justifySelf:"flex-end",
                                // textAlign:"right",
                                backgroundColor: themeColor.primary.main, padding: "10px 25px", color: "#fff", fontFamily: "unna", textTransform: "none", fontSize: 16, borderRadius: "20px"
                            }}> Book Now</Button>


                    </Box>
                </Grid>
            </Grid>
        </Grid>
        </motion.div>
    );
};

export default YatchCard;

