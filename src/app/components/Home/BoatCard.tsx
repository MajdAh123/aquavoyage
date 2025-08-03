import themeColor from "@/app/constant/color";
import { Box, Grid, Typography, Button, Divider } from "@mui/material";
import Image from "next/image";
import CropOutlinedIcon from '@mui/icons-material/CropOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SentimentSatisfiedAltOutlinedIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined';

import { useRouter } from "next/navigation";
import { YachtModel } from "@/models/yacht.model";
interface yacht {
    yatch: YachtModel
}


const BoatCard: React.FC<yacht> = ({ yatch }) => {
    const route = useRouter();
    return (
        <Grid item >
            <Box
             onClick={()=>{ route.push(`/yatch?slug=${encodeURIComponent(yatch.slug)}`);}}
                sx={{

                    maxWidth: 350,
                    background: "linear-gradient(145deg, #f6f6f9, #e9e9ef)",
                    borderRadius: "16px",
                    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)",
                    overflow: "hidden",
                    border: "1px solid #C8D7FF",
                    transition: "transform 0.5s ease, box-shadow 0.5s ease",
                    transformStyle: "preserve-3d",
                    "&:hover": {
                        transform: "scale(1.05) rotateX(4deg) rotateY(-4deg)",
                        boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.2)",
                    },
                }}
            >
                {/* Image Section */}
                <Box
                    sx={{
                        position: "relative",
                        height: "200px",
                        overflow: "hidden",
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
                </Box>

                {/* Content Section */}
                <Box sx={{ padding: "20px" }}>
                    {/* Title and Rating */}
                    <Grid container justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" sx={{ fontWeight: 500, color: "#333" }} fontFamily={"DM Sans"}>
                            {yatch.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#f57c00", fontWeight: "400" }} fontFamily={"Unna"}>
                            {yatch.rate}/5
                        </Typography>
                    </Grid>

                    {/* Info Row */}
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

                    {/* Description */}
                    <Typography
                        variant="body2"
                        fontFamily={"DM Sans"}
                        fontWeight={400}
                        fontSize={"16px"}
                        sx={{ color: "#757575", marginTop: "8px", marginBottom: "16px" }}
                    >
                        {yatch.shore_desc}
                    </Typography>

                    {/* Footer */}
                    <Grid container justifyContent="space-between" alignItems="center">
                        <Grid display={"flex"} alignContent={"center"}>
                            {/* <AttachMoneyOutlinedIcon
                                style={{ fontFamily: "Unna", width: 25, padding: 0, color: themeColor.black.main }}
                                sx={{ mt: 1, position: "absolute" }}
                            /> */}
                            {/* <Typography
                                variant="h6"
                                fontFamily={"Unna"}
                                sx={{ fontWeight: 400, color: themeColor.black.main, ml: 2.5, fontSize: 24 }}
                            >
                               {yatch.price_per_day.toLocaleString()}<span style={{fontSize:10}}>AED </span>/day
                            </Typography> */}
                        </Grid>
                        <Button
                        onClick={()=>{ route.push(`/yatch?slug=${encodeURIComponent(yatch.slug)}`);}}
                            variant="contained"
                            sx={{
                                backgroundColor: themeColor.secondary.main,
                                textTransform: "none",
                                borderRadius: "8px",
                                padding: "8px 20px",
                                fontFamily: "Unna",
                                position: "relative",
                                overflow: "hidden",
                                "&:before": {
                                    content: '""',
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    width: "120%",
                                    height: "120%",
                                    background: "rgba(255, 255, 255, 0.3)",
                                    borderRadius: "50%",
                                    transform: "translate(-50%, -50%) scale(0)",
                                    transition: "transform 0.4s ease",
                                },
                                "&:hover:before": {
                                    transform: "translate(-50%, -50%) scale(1.5)",
                                },
                                "&:hover": {
                                    backgroundColor: themeColor.secondary.dark,
                                    transform: "scale(1.1)",
                                },
                            }}
                        >
                            Book Now
                        </Button>
                    </Grid>
                </Box>
            </Box>
        </Grid>
    );
};

export default BoatCard;
